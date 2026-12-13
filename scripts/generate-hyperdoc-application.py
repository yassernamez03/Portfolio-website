"""Generate DeepLeaf resume PDFs; optionally regenerate the cover letter.

The content is a class exercise based on the public DeepLeaf internship page
and Yasser Namez's existing CV and project notes. It is not a submitted
application.
"""

from pathlib import Path
import sys

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    HRFlowable,
    NextPageTemplate,
    PageBreak,
    PageTemplate,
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
    body_size = 9.4
    return {
        "name": ParagraphStyle(
            "name",
            fontName="Helvetica-Bold",
            fontSize=22 if visual else 19,
            leading=26 if visual else 23,
            textColor=CHARCOAL,
            spaceAfter=3,
        ),
        "target": ParagraphStyle(
            "target",
            fontName="Helvetica-Bold",
            fontSize=10.2,
            leading=14,
            textColor=TEAL if visual else CHARCOAL,
            spaceAfter=5,
        ),
        "contact": ParagraphStyle(
            "contact",
            fontName="Helvetica",
            fontSize=8.5,
            leading=12,
            textColor=MUTED if visual else CHARCOAL,
            spaceAfter=9,
        ),
        "section": ParagraphStyle(
            "section",
            fontName="Helvetica-Bold",
            fontSize=10.2,
            leading=14,
            textColor=BLUE if visual else CHARCOAL,
            spaceBefore=11,
            spaceAfter=5,
        ),
        "entry": ParagraphStyle(
            "entry",
            fontName="Helvetica-Bold",
            fontSize=body_size,
            leading=13.2,
            textColor=CHARCOAL,
            spaceBefore=6,
            spaceAfter=3,
        ),
        "body": ParagraphStyle(
            "body",
            fontName="Helvetica",
            fontSize=body_size,
            leading=13.5,
            textColor=CHARCOAL,
            spaceAfter=4,
        ),
        "bullet": ParagraphStyle(
            "bullet",
            fontName="Helvetica",
            fontSize=body_size,
            leading=13.5,
            textColor=CHARCOAL,
            leftIndent=11,
            firstLineIndent=-7,
            spaceAfter=3,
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
        paragraph("Target: Full-Stack &amp; AI Engineering Intern | DeepLeaf", s["target"]),
        paragraph(
            "Morocco | +212 629143965 | yasser.namez3@gmail.com<br/>"
            "linkedin.com/in/yasser-namez/ | github.com/yassernamez03 | yassernamez.tech | "
            "medium.com/@yasser.namez",
            s["contact"],
        ),
    ]
    section(story, "Profile", s, visual)
    story.append(
        paragraph(
            "<b>Final-year Software Engineering student</b> skilled in systems engineering, "
            "secure backend services (Spring Boot, FastAPI, Django), REST APIs, asynchronous "
            "workflows, full-stack products, role-based access control (RBAC), and AI integrations. "
            "Seeking a final-year internship (PFE) to deliver reliable, user-focused software. "
            "My FastAPI, Next.js, LangGraph, RAG, and PostgreSQL work aligns with DeepLeaf's "
            "full-stack and AI engineering role.",
            s["body"],
        )
    )
    section(story, "Education", s, visual)
    story.append(paragraph("<b>State Engineer Degree, Software &amp; Information Systems Engineering</b> | "
                           "ENSET Mohammedia, Hassan II University | Mohammedia | 2024-2027", s["body"]))
    story.append(paragraph("<b>Bachelor's Degree, Artificial Intelligence &amp; Data Science</b> | "
                           "EST, Moulay Ismail University | Meknes | 2023-2024", s["body"]))
    story.append(paragraph("<b>University Diploma of Technology, Business Intelligence &amp; Data Science</b> | "
                           "EST, Cadi Ayyad University | Essaouira | 2021-2023", s["body"]))

    section(story, "Experience", s, visual)
    story.append(paragraph("Software &amp; AI Engineer Intern | Elavi, Casablanca | Jun-Sep 2026", s["entry"]))
    bullet(story, "Built an API-ready, multi-agent financial analysis system using FastAPI and LangGraph, "
           "exposing structured REST endpoints with Pydantic validation for company analysis, comparison, "
           "and automated Markdown report generation.", s)
    bullet(story, "Integrated Model Context Protocol servers and PostgreSQL/pgvector for real-time market "
           "data and RAG over SEC filings, implementing asynchronous workflows and local synthetic data "
           "fallbacks to ensure system reliability.", s)
    bullet(story, "Implemented AI evaluation and observability using LangSmith tracing, Ragas, and DeepEval, "
           "enforcing grounding checks, role-based tool restrictions, and human approval gates for sensitive "
           "financial workflows.", s)
    story.append(paragraph("Software &amp; AI Engineer Intern | INEOS, Casablanca | Jun-Sep 2025", s["entry"]))
    bullet(story, "Contributed to a FastAPI/PostgreSQL platform ingesting findings from five scanners into "
           "a unified model.", s)
    bullet(story, "Implemented RabbitMQ background jobs, JWT/RBAC authentication and authorization, and "
           "WebSocket services for real-time updates; integrated LangChain tools for classification, "
           "risk summaries, and remediation guidance.", s)
    story.append(paragraph("Full Stack Developer Intern | Union Concept, Rabat | Feb-May 2025", s["entry"]))
    bullet(story, "Contributed Spring Boot/React features across five business modules: HR, inventory, "
           "billing, sales, and reporting, helping improve production and financial tracking efficiency.", s)
    bullet(story, "Developed REST APIs using Spring MVC, Spring Data JPA, PostgreSQL, typed DTO validation, "
           "pagination, and structured error responses.", s)
    bullet(story, "Implemented OAuth 2.0/JWT authentication and RBAC authorization with Spring Security; "
           "added real-time WebSocket updates and Docker-based integration.", s)
    story.append(paragraph("Machine Learning Engineer Intern | CHU Mohammed VI, Oujda | Mar-Jun 2024", s["entry"]))
    bullet(story, "Developed APTOS/IDRiD pipelines with OpenCV preprocessing, U-Net lesion segmentation, "
           "and EfficientNetB3 transfer learning for binary detection and five-class severity classification.", s)
    bullet(story, "Applied controlled train/validation splits, augmentation, error analysis, "
           "recall/F1/ROC-AUC, and Flask inference; the IDRiD U-Net microaneurysm model achieved "
           "0.78 Dice, 0.87 accuracy, 0.76 sensitivity, and 0.89 specificity.", s)

    story.append(PageBreak())
    section(story, "Projects", s, visual)
    story.append(paragraph(
        'Microservices-Based Intelligent Job Application Assistant | '
        '<link href="https://github.com/yassernamez03/Intelligent-job-application-Assistant">GitHub</link>',
        s["entry"],
    ))
    bullet(story, "Built a Next.js frontend, API gateway, and seven FastAPI microservices with Pydantic, "
           "PostgreSQL, LangGraph, and Redis Pub/Sub for agent-to-agent (A2A) communication and "
           "LangSmith tracing.", s)
    bullet(story, "Integrated Whisper STT and ElevenLabs TTS for mock interviews; containerized and "
           "deployed services with Docker, Terraform, and AWS, including autoscaling and load balancing.", s)
    story.append(paragraph(
        'Agentic RAG Documentation Platform | '
        '<link href="https://github.com/yassernamez03/Agentic-RAG-Documentation-Platform">GitHub</link>',
        s["entry"],
    ))
    bullet(story, "Built an agentic RAG platform with PDF ingestion, structural chunking, OpenAI SDK and "
           "embeddings, Supabase, and pgvector for semantic retrieval with role-based access control.", s)
    bullet(story, "Implemented internal and hybrid retrieval modes using GPT-4o-mini, reranking, source "
           "attribution, and Ragas evaluation.", s)
    story.append(paragraph(
        'Multimodal Career Assistant | <link href="https://github.com/yassernamez03/TARI9-AI">GitHub</link>',
        s["entry"],
    ))
    bullet(story, "Fine-tuned 4-bit Qwen2.5-VL-7B with LoRA/QLoRA and Unsloth on 2,000 Arabic/Darija "
           "career-guidance examples using train, validation, and test splits.", s)
    bullet(story, "Built a Darija speech pipeline with Qwen3-ASR and YourTTS/VITS using 16kHz audio.", s)

    section(story, "Technical skills", s, visual)
    for label, value in [
        ("Languages", "Java, Python, JavaScript, HTML, CSS, TypeScript, SQL, C, R, Go"),
        ("Backend &amp; Web", "Spring Boot, FastAPI, Flask, Django, Node.js, React, Next.js, REST APIs"),
        ("Databases", "PostgreSQL/pgvector, MySQL, MongoDB, Supabase, Redis, RabbitMQ, ChromaDB, Pinecone"),
        ("Cloud &amp; DevOps", "Docker, Terraform, GitHub Actions, AWS, OCI, Linux, Kubeflow, Vercel"),
        ("AI Engineering", "LangChain, LangGraph, RAG, MCP, OpenAI SDK, Hugging Face, LangSmith, Ragas, DeepEval"),
    ]:
        story.append(paragraph(f"<b>{label}:</b> {value}", s["body"]))

    section(story, "Leadership &amp; achievements", s, visual)
    story.append(paragraph("<b>ML/AI Tech Lead</b> | GDG on Campus ENSET Mohammedia | Sep 2024-Jun 2026", s["body"]))
    story.append(paragraph("<b>4th Place</b> | Lenovo x Enactus Hackathon: Gaming for Impact &amp; Education | Dec 2025", s["body"]))
    story.append(paragraph("<b>1st Place</b> | Code IT V8.0 | Mar 2025", s["body"]))

    section(story, "Certifications", s, visual)
    story.append(paragraph("<b>Foundation: Introduction to Deep Agents</b> | LangChain | Jul 2026", s["body"]))
    story.append(paragraph("<b>AI Engineer for Developers Associate</b> | DataCamp | Apr 2026", s["body"]))
    story.append(paragraph("<b>EF SET English Certificate - C2 Proficient</b> | Jan 2026", s["body"]))
    story.append(paragraph("<b>AWS Academy Graduate - Cloud Foundations</b> | AWS Academy | Dec 2025", s["body"]))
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
    canvas.drawString(44, PAGE_HEIGHT - 76, "Target: Full-Stack & AI Engineering Intern")
    canvas.setFont("Helvetica", 8)
    canvas.drawString(44, PAGE_HEIGHT - 93, "DeepLeaf application | Morocco")
    canvas.drawString(44, PAGE_HEIGHT - 106, "yasser.namez3@gmail.com | +212 629143965")
    canvas.drawString(44, PAGE_HEIGHT - 119, "linkedin.com/in/yasser-namez/ | github.com/yassernamez03")
    portrait = ImageReader(str(PORTRAIT))
    canvas.drawImage(portrait, PAGE_WIDTH - 117, PAGE_HEIGHT - 111, width=80, height=88,
                     preserveAspectRatio=True, anchor="c", mask="auto")
    canvas.setFillColor(MUTED)
    canvas.setFont("Helvetica", 7.5)
    canvas.drawRightString(PAGE_WIDTH - 44, 23, f"{doc.page} / 2")
    canvas.restoreState()


def draw_visual_later_header(canvas, doc):
    canvas.saveState()
    canvas.setFillColor(CHARCOAL)
    canvas.rect(0, PAGE_HEIGHT - 39, PAGE_WIDTH, 39, fill=1, stroke=0)
    canvas.setFillColor(colors.white)
    canvas.setFont("Helvetica-Bold", 11)
    canvas.drawString(44, PAGE_HEIGHT - 25, "Yasser Namez")
    canvas.setFont("Helvetica", 8)
    canvas.drawRightString(PAGE_WIDTH - 44, PAGE_HEIGHT - 25, "DeepLeaf application")
    canvas.setFillColor(MUTED)
    canvas.drawRightString(PAGE_WIDTH - 44, 23, f"{doc.page} / 2")
    canvas.restoreState()


def draw_ats_footer(canvas, doc):
    canvas.saveState()
    canvas.setFillColor(MUTED)
    canvas.setFont("Helvetica", 8)
    canvas.drawRightString(PAGE_WIDTH - 44, 23, f"{doc.page} / 2")
    canvas.restoreState()


def build_resumes():
    OUTPUT.mkdir(exist_ok=True)
    ats = OUTPUT / "deepleaf-ats-resume.pdf"
    SimpleDocTemplate(
        str(ats), pagesize=A4, leftMargin=44, rightMargin=44, topMargin=40,
        bottomMargin=38, title="Yasser Namez - DeepLeaf ATS resume", author="Yasser Namez",
    ).build(resume_story(), onFirstPage=draw_ats_footer, onLaterPages=draw_ats_footer)

    visual = OUTPUT / "deepleaf-photo-resume.pdf"
    story = resume_story(visual=True)
    # The designed header carries the name and target, so the body begins at Profile.
    story = [
        NextPageTemplate("Later"),
        paragraph("Portfolio: yassernamez.tech | Writing: medium.com/@yasser.namez",
                  styles(visual=True)["contact"]),
        *story[3:],
    ]
    doc = BaseDocTemplate(
        str(visual), pagesize=A4,
        title="Yasser Namez - DeepLeaf visual resume", author="Yasser Namez",
    )
    first_frame = Frame(44, 40, PAGE_WIDTH - 88, PAGE_HEIGHT - 185, leftPadding=0,
                        bottomPadding=0, rightPadding=0, topPadding=0)
    later_frame = Frame(44, 40, PAGE_WIDTH - 88, PAGE_HEIGHT - 100, leftPadding=0,
                        bottomPadding=0, rightPadding=0, topPadding=0)
    doc.addPageTemplates([
        PageTemplate(id="First", frames=[first_frame], onPage=draw_visual_header),
        PageTemplate(id="Later", frames=[later_frame], onPage=draw_visual_later_header),
    ])
    doc.build(story)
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
    outputs = list(build_resumes())
    if "--letter" in sys.argv:
        outputs.append(build_letter())
    for file in outputs:
        print(file)
