export default function handler(req, res) {
  if (req.method === "POST") {
    const { name } = req.body;
    return res.status(200).json({ message: `Thanks ${name || "there"}, message received.` });
  }
  return res.status(405).json({ message: "Method not allowed" });
}
