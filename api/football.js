
module.exports = async (req, res) => {
  const token = process.env.FOOTBALL_DATA_TOKEN;

  if (!token) {
    return res.status(500).json({
      error: "Add FOOTBALL_DATA_TOKEN in Vercel Environment Variables."
    });
  }

  const path = String(req.query.path || "");

  if (!/^(matches|competitions\/[A-Z0-9]+\/(matches|standings))(\?.*)?$/.test(path)) {
    return res.status(400).json({
      error: "Unsupported API path."
    });
  }

  try {
    const response = await fetch(
      "https://api.football-data.org/v4/" + path,
      {
        headers: {
          "X-Auth-Token": token
        }
      }
    );

    const body = await response.text();

    res.setHeader("Content-Type", "application/json");
    res.setHeader("Cache-Control", "s-maxage=30");

    return res.status(response.status).send(body);

  } catch (error) {
    return res.status(502).json({
      error: "Could not contact football-data.org."
    });
  }
};
