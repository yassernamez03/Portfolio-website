"""Generate the three DeepLeaf application PDFs used by the hyperdoc.

The content is a class exercise based on the public DeepLeaf internship page
and Yasser Namez's existing CV and project notes. It is not a submitted
application.
"""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.platypus import (
    HRFlowable,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
)


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "static"
PORTRAIT = ROOT / "assets" / "hyperdoc" / "portrait.png"
PAGE_WIDTH, PAGE_HEIGHT = A4
CHARCOAL = colors.HexColor("#353535")
BLUE = colors.HexColor("#284b63")
TEAL = colors.HexColor("#277c7b")
MUTED = colors.HexColor("#526168")


def styles(visual=False):
    body_size = 9.0 if visual else 8.75
    return {
        "name": ParagraphStyle(
            "name",
            fontName="Helvetica-Bold",
            fontSize=22 if visual else 18,
            leading=25 if visual else 21,
            textColor=CHARCOAL,
            spaceAfter=3,
        ),
        "target": ParagraphStyle(
            "target",
            fontName="Helvetica-Bold",
            fontSize=10,
            leading=13,
            textColor=TEAL if visual else CHARCOAL,
            spaceAfter=5,
        ),
        "contact": ParagraphStyle(
            "contact",
            fontName="Helvetica",
            fontSize=8,
            leading=11,
            textColor=MUTED if visual else CHARCOAL,
            spaceAfter=7,
        ),
        "section": ParagraphStyle(
            "section",
            fontName="Helvetica-Bold",
            fontSize=9.2 if visual else 9,
            leading=12,
            textColor=BLUE if visual else CHARCOAL,
            spaceBefore=10 if visual else 8,
            spaceAfter=4,
        ),
        "entry": ParagraphStyle(
            "entry",
            fontName="Helvetica-Bold",
            fontSize=body_size,
            leading=11.5,
            textColor=CHARCOAL,
            spaceBefore=4,
            spaceAfter=2,
        ),
        "body": ParagraphStyle(
            "body",
            fontName="Helvetica",
            fontSize=body_size,
            leading=11.7,
            textColor=CHARCOAL,
            spaceAfter=3,
        ),
        "bullet": ParagraphStyle(
            "bullet",
            fontName="Helvetica",
            fontSize=body_size,
            leading=11.7,
            textColor=CHARCOAL,
            leftIndent=11,
            firstLineIndent=-7,
            spaceAfter=2,
        ),
    }


def paragraph(text, style):
    return Paragraph(text, style)


def section(story, title, s, visual=False):
    story.append(paragraph(title.upper(), s["section"]))
    if visual:
        story.append(HRFlowable(width="100%", thickness=0.6, color=TEAL, spaceAfter=3))


def bullet(story, text, s):
    story.append(paragraph("- " + text, s["bullet"]))


def resume_story(visual=False):
    s = styles(visual)
    story = [
        paragraph("Yasser Namez", s["name"]),
        paragraph("Full-Stack &amp; AI Engineering Intern | DeepLeaf application", s["target"]),
        paragraph(
            "Morocco | +212 629143965 | yasser.namez3@gmail.com<br/>"
            "linkedin.com/in/yasser-namez/ | github.com/yassernamez03 | yassernamez.tech",
            s["contact"],
        ),
    ]
    section(story, "Profile", s, visual)
    story.append(
        paragraph(
            "Final-year Software Engineering student at ENSET Mohammedia (2027) with hands-on "
            "FastAPI, Next.js/TypeScript, LangGraph, PostgreSQL/pgvector and Docker work. "
            "I build backend services and agentic retrieval workflows with source grounding, "
            "evaluation and human review.",
            s["body"],
        )
    )
    section(story, "Relevant experience", s, visual)
    story.append(paragraph("Software &amp; AI Engineer Intern | Elavi, Casablanca | Jun-Sep 2026", s["entry"]))
    bullet(story, "Prototyped financial analysis workflows with FastAPI, LangGraph and Pydantic REST endpoints.", s)
    bullet(story, "Connected PostgreSQL/pgvector retrieval to document analysis; added tracing, evaluation and human approval gates.", s)
    story.append(paragraph("Software &amp; AI Engineer Intern | INEOS Cyberdefense, Casablanca | Jun-Sep 2025", s["entry"]))
    bullet(story, "Contributed to a FastAPI/PostgreSQL platform that normalized scanner findings; implemented background jobs, access controls and WebSocket updates.", s)
    story.append(paragraph("Full Stack Developer Intern | Union Concept, Rabat | Feb-May 2025", s["entry"]))
    bullet(story, "Built Spring Boot/React business features and REST APIs backed by PostgreSQL, with authentication and real-time updates.", s)

    section(story, "Selected projects", s, visual)
    story.append(paragraph("Intelligent Job Application Assistant | github.com/yassernamez03/Intelligent-job-application-Assistant", s["entry"]))
    bullet(story, "Built a Next.js frontend and FastAPI services with LangGraph, PostgreSQL and Redis; project infrastructure includes Docker, Terraform and AWS configuration.", s)
    story.append(paragraph("Agentic RAG Documentation Platform | github.com/yassernamez03/Agentic-RAG-Documentation-Platform", s["entry"]))
    bullet(story, "Built a Next.js/TypeScript documentation prototype with PDF ingestion, PostgreSQL/pgvector retrieval, tool use and source attribution.", s)

    section(story, "Education", s, visual)
    story.append(paragraph("State Engineer Degree, Software &amp; Information Systems Engineering | ENSET Mohammedia | 2024-2027", s["body"]))
    story.append(paragraph("Bachelor's Degree, Artificial Intelligence &amp; Data Science | EST Meknes | 2023-2024", s["body"]))
    section(story, "Technical skills", s, visual)
    story.append(paragraph(
        "<b>Languages:</b> Python, TypeScript, Java, SQL  |  "
        "<b>Web:</b> FastAPI, Next.js, React, REST APIs  |  "
        "<b>AI:</b> LangGraph, RAG, tool calling, LLM evaluation  |  "
        "<b>Data &amp; delivery:</b> PostgreSQL/pgvector, Redis, Docker, AWS, Git",
        s["body"],
    ))
    return story


def draw_visual_header(canvas, doc):
    canvas.saveState()
    canvas.setFillColor(CHARCOAL)
    canvas.rect(0, PAGE_HEIGHT - 125, PAGE_WIDTH, 125, fill=1, stroke=0)
    canvas.setFillColor(colors.HexColor("#5bc0be"))
    canvas.rect(0, PAGE_HEIGHT - 130, PAGE_WIDTH, 5, fill=1, stroke=0)
    canvas.setFillColor(colors.white)
    canvas.setFont("Helvetica-Bold", 24)
    canvas.drawString(44, PAGE_HEIGHT - 55, "Yasser Namez")
    canvas.setFont("Helvetica", 11)
    canvas.drawString(44, PAGE_HEIGHT - 76, "Software + AI engineering")
    canvas.setFont("Helvetica", 8)
    canvas.drawString(44, PAGE_HEIGHT - 93, "DeepLeaf application | Sidi Bennour, Morocco")
    canvas.drawString(44, PAGE_HEIGHT - 106, "yasser.namez3@gmail.com | +212 629143965")
    canvas.drawString(44, PAGE_HEIGHT - 119, "linkedin.com/in/yasser-namez/ | github.com/yassernamez03")
    portrait = ImageReader(str(PORTRAIT))
    canvas.drawImage(portrait, PAGE_WIDTH - 117, PAGE_HEIGHT - 111, width=80, height=88,
                     preserveAspectRatio=True, anchor="c", mask="auto")
    canvas.restoreState()


def build_resumes():
    OUTPUT.mkdir(exist_ok=True)
    ats = OUTPUT / "deepleaf-ats-resume.pdf"
    SimpleDocTemplate(
        str(ats), pagesize=A4, leftMargin=44, rightMargin=44, topMargin=40,
        bottomMargin=38, title="Yasser Namez - DeepLeaf ATS resume", author="Yasser Namez",
    ).build(resume_story())

    visual = OUTPUT / "deepleaf-photo-resume.pdf"
    story = resume_story(visual=True)
    # The designed header carries the name and target, so the body begins at Profile.
    story = story[3:]
    SimpleDocTemplate(
        str(visual), pagesize=A4, leftMargin=44, rightMargin=44, topMargin=145,
        bottomMargin=37, title="Yasser Namez - DeepLeaf visual resume", author="Yasser Namez",
    ).build(story, onFirstPage=draw_visual_header)
    return ats, visual


def build_letter():
    output = OUTPUT / "deepleaf-cover-letter.pdf"
    s = styles()
    letter = [
        paragraph("Yasser Namez", s["name"]),
        paragraph("Morocco | +212 629143965 | yasser.namez3@gmail.com", s["contact"]),
        Spacer(1, 20),
        paragraph("13 December 2026", s["body"]),
        Spacer(1, 11),
        paragraph("DeepLeaf Hiring Team<br/>Sidi Bennour, Morocco", s["body"]),
        Spacer(1, 16),
        paragraph("<b>Re: Full-Stack &amp; AI Engineering Intern</b>", s["body"]),
        Spacer(1, 12),
        paragraph("Dear DeepLeaf Hiring Team,", s["body"]),
        Spacer(1, 10),
        paragraph(
            "I am applying for the Full-Stack &amp; AI Engineering Intern role. I am a final-year "
            "Software Engineering student at ENSET Mohammedia, and the combination of FastAPI "
            "services, Next.js interfaces and agentic workflows in your announcement closely "
            "matches the systems I have been building.",
            s["body"],
        ),
        Spacer(1, 10),
        paragraph(
            "At Elavi, I prototyped financial-analysis workflows with FastAPI and LangGraph, "
            "connected document retrieval to structured analysis, and worked with evaluation and "
            "human-review controls. Earlier, at INEOS Cyberdefense, I contributed to a FastAPI "
            "and PostgreSQL platform that brought findings from several scanners into one workflow. "
            "These experiences taught me to treat reliability, traceability and user needs as part "
            "of the engineering task.",
            s["body"],
        ),
        Spacer(1, 10),
        paragraph(
            "My Agentic RAG Documentation Platform is a Next.js and TypeScript prototype that "
            "ingests PDFs, retrieves evidence with PostgreSQL/pgvector and attributes sources in "
            "answers. My Intelligent Job Application Assistant connects a Next.js interface to "
            "FastAPI services and LangGraph workflows. Together, these projects give me a relevant "
            "starting point for DeepLeaf's full-stack and AI work, while leaving plenty for me to "
            "learn from your team and the agricultural domain.",
            s["body"],
        ),
        Spacer(1, 10),
        paragraph(
            "I would welcome a conversation about the role and how I could contribute to useful, "
            "well-grounded tools for DeepLeaf's users. My portfolio and project repositories are "
            "linked in the accompanying resume.",
            s["body"],
        ),
        Spacer(1, 15),
        paragraph("Sincerely,<br/>Yasser Namez", s["body"]),
    ]
    SimpleDocTemplate(
        str(output), pagesize=A4, leftMargin=54, rightMargin=54, topMargin=55,
        bottomMargin=48, title="Yasser Namez - DeepLeaf cover letter", author="Yasser Namez",
    ).build(letter)
    return output


if __name__ == "__main__":
    for file in (*build_resumes(), build_letter()):
        print(file)
