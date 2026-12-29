package app.example.android;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.nio.charset.StandardCharsets;

/**
 * LAN sync, the phone as the client (when a computer showed a QR code): one plain HTTP request over a raw socket to a private address.
 * A raw socket on purpose: the app's network policy forbids cleartext for everything else, and this talks only to the local network,
 * only sealed (encrypted) bodies, only to an address Policy.privateIpv4 accepts.
 */
final class LanClient {
    private static final int MAX = 64 * 1024 * 1024;

    private LanClient() {
    }

    /** The response body of GET/POST, or null when anything went wrong (refused address, no connection, not a 200). */
    static String request(String host, int port, String method, String path, String body, boolean allowLoopback) {
        if (!(Policy.privateIpv4(host) || (allowLoopback && host.equals("127.0.0.1")))) return null;
        try (Socket s = new Socket()) {
            s.connect(new InetSocketAddress(host, port), 5000);
            s.setSoTimeout(30000);
            byte[] b = body == null ? new byte[0] : body.getBytes(StandardCharsets.UTF_8);
            OutputStream out = s.getOutputStream();
            ByteArrayOutputStream req = new ByteArrayOutputStream();
            req.write((method + " " + path + " HTTP/1.1\r\nHost: " + host + ":" + port + "\r\nContent-Type: text/plain\r\nContent-Length: " + b.length + "\r\nConnection: close\r\n\r\n").getBytes(StandardCharsets.US_ASCII));
            req.write(b);
            out.write(req.toByteArray()); // one write: head and body travel together
            out.flush();
            InputStream in = s.getInputStream();
            ByteArrayOutputStream all = new ByteArrayOutputStream();
            byte[] buf = new byte[16384];
            for (int n; (n = in.read(buf)) > 0; ) {
                all.write(buf, 0, n);
                if (all.size() > MAX) return null;
            }
            String text = all.toString("UTF-8");
            int split = text.indexOf("\r\n\r\n");
            if (split < 0 || !text.startsWith("HTTP/1.") || !text.substring(0, text.indexOf("\r\n")).contains(" 200")) return null;
            return text.substring(split + 4);
        } catch (Exception e) {
            return null;
        }
    }
}
