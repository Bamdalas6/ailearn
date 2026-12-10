// Draws a certificate onto a canvas so it can be shown and downloaded as an image.

export const SITE = "Ailearn";

export function drawCertificate(course, cert) {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 1130;
  const c = canvas.getContext("2d");

  c.fillStyle = "#fbfaf4";
  c.fillRect(0, 0, 1600, 1130);
  c.strokeStyle = "#3f6d0c";
  c.lineWidth = 10;
  c.strokeRect(40, 40, 1520, 1050);
  c.lineWidth = 2;
  c.strokeRect(64, 64, 1472, 1002);

  c.textAlign = "center";
  const line = (text, y, size, { color = "#15171a", weight = 400, family = "Georgia, serif" } = {}) => {
    c.fillStyle = color;
    let px = size;
    do {
      c.font = `${weight} ${px}px ${family}`;
      px -= 2;
    } while (c.measureText(text).width > 1340 && px > 14);
    c.fillText(text, 800, y);
  };

  line(SITE.toUpperCase(), 190, 34, { color: "#3f6d0c", weight: 700, family: "system-ui, sans-serif" });
  line("Certificate of Completion", 320, 78);
  line("This records that", 430, 32, { color: "#5d6470" });
  line(cert.name, 550, 90, { weight: 700 });
  line("completed all lessons and the project in", 660, 32, { color: "#5d6470" });
  line(course.title, 760, 60);
  line(`${course.depth ?? "Short course"} · ${course.lessons.length} lessons`, 825, 28, { color: "#5d6470" });
  line(`Issued ${cert.date}  ·  Reference ${cert.id}`, 910, 28, { family: "system-ui, sans-serif" });
  line("Self-paced course. Not an accredited qualification and not independently verified.", 990, 24, { color: "#5d6470", family: "system-ui, sans-serif" });

  return canvas;
}
