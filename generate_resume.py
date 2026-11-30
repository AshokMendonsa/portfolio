import os
import shutil
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)

def create_resume(output_pdf_path):
    doc = SimpleDocTemplate(
        output_pdf_path,
        pagesize=letter,
        leftMargin=32,
        rightMargin=32,
        topMargin=22,
        bottomMargin=22
    )

    styles = getSampleStyleSheet()

    PRIMARY = colors.HexColor('#0F172A')
    ACCENT = colors.HexColor('#1D4ED8')
    TEXT_DARK = colors.HexColor('#1E293B')
    TEXT_MUTED = colors.HexColor('#475569')
    LINE_COLOR = colors.HexColor('#CBD5E1')

    name_style = ParagraphStyle(
        'NameStyle', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=19, leading=21,
        textColor=PRIMARY, alignment=1, spaceAfter=2
    )
    title_style = ParagraphStyle(
        'TitleStyle', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=9.6, leading=11.5,
        textColor=ACCENT, alignment=1, spaceAfter=3
    )
    contact_style = ParagraphStyle(
        'ContactStyle', parent=styles['Normal'],
        fontName='Helvetica', fontSize=8.3, leading=10.5,
        textColor=TEXT_MUTED, alignment=1, spaceAfter=5
    )
    section_heading = ParagraphStyle(
        'SectionHeading', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=9.2, leading=10.8,
        textColor=PRIMARY, spaceBefore=4, spaceAfter=2.5
    )
    body_style = ParagraphStyle(
        'BodyStyle', parent=styles['Normal'],
        fontName='Helvetica', fontSize=8.4, leading=11,
        textColor=TEXT_DARK
    )
    summary_style = ParagraphStyle(
        'SummaryStyle', parent=styles['Normal'],
        fontName='Helvetica', fontSize=8.4, leading=11.2,
        textColor=TEXT_DARK, alignment=4
    )
    job_title_left = ParagraphStyle(
        'JobTitleLeft', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=8.9, leading=11,
        textColor=PRIMARY
    )
    job_date_right = ParagraphStyle(
        'JobDateRight', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=8.2, leading=11,
        textColor=TEXT_MUTED, alignment=2
    )
    sub_left = ParagraphStyle(
        'SubLeft', parent=styles['Normal'],
        fontName='Helvetica-Oblique', fontSize=8.1, leading=10,
        textColor=TEXT_MUTED
    )
    bullet_style = ParagraphStyle(
        'BulletStyle', parent=styles['Normal'],
        fontName='Helvetica', fontSize=8.3, leading=10.8,
        textColor=TEXT_DARK, leftIndent=10, firstLineIndent=-10, spaceAfter=1.4
    )
    skill_label = ParagraphStyle(
        'SkillLabel', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=8.3, leading=10.8,
        textColor=PRIMARY
    )
    skill_val = ParagraphStyle(
        'SkillVal', parent=styles['Normal'],
        fontName='Helvetica', fontSize=8.3, leading=10.8,
        textColor=TEXT_DARK
    )

    def make_header_table(left_top, right_top, left_sub):
        t = Table(
            [
                [Paragraph(left_top, job_title_left), Paragraph(right_top, job_date_right)],
                [Paragraph(left_sub, sub_left), Paragraph("", job_date_right)],
            ],
            colWidths=[420, 128]
        )
        t.setStyle(TableStyle([
            ('VALIGN', (0, 0), (-1, -1), 'TOP'),
            ('TOPPADDING', (0, 0), (-1, -1), 0),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 1),
            ('LEFTPADDING', (0, 0), (-1, -1), 0),
            ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ]))
        return t

    story = []

    # 1. HEADER
    story.append(Paragraph("ASHOK MENDONSA", name_style))
    story.append(Paragraph("Software Engineer &bull; Full-Stack &amp; Android Developer &bull; MCA '27", title_style))
    contact_text = (
        'Udupi, Karnataka, India &nbsp;|&nbsp; '
        '<font color="#1D4ED8"><a href="mailto:ashokmendonsa2468@gmail.com">ashokmendonsa2468@gmail.com</a></font> &nbsp;|&nbsp; '
        '<font color="#1D4ED8"><a href="https://www.linkedin.com/in/ashok-m-468476233/">linkedin.com/in/ashok-m-468476233</a></font> &nbsp;|&nbsp; '
        '<font color="#1D4ED8"><a href="https://github.com/AshokMendonsa">github.com/AshokMendonsa</a></font>'
    )
    story.append(Paragraph(contact_text, contact_style))
    story.append(HRFlowable(width="100%", thickness=1.4, color=PRIMARY, spaceBefore=0, spaceAfter=3))

    # 2. SUMMARY
    story.append(Paragraph("PROFESSIONAL SUMMARY", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.6, color=LINE_COLOR, spaceBefore=0, spaceAfter=2.5))
    story.append(Paragraph(
        "Software Engineer and postgraduate MCA student at Poornaprajna Institute of Management (PIM), Udupi, "
        "with practical experience across native Android apps, full-stack web backends (PHP, Django, Node.js), "
        "and 3NF-normalized relational databases. NPTEL Elite certified in Generative AI for Computer Vision (91%, IIT Guwahati) "
        "and Cloud Computing (IIT Kharagpur). Comfortable owning features end to end and collaborating via Git.",
        summary_style
    ))
    story.append(Spacer(1, 2))

    # 3. EDUCATION
    story.append(Paragraph("EDUCATION", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.6, color=LINE_COLOR, spaceBefore=0, spaceAfter=2.5))
    story.append(make_header_table(
        "<b>Poornaprajna Institute of Management (PIM)</b>",
        "10/2025 – 10/2027 (Expected)",
        "Master of Computer Applications (MCA) &bull; Udupi, Karnataka"
    ))
    story.append(Paragraph(
        "<b>Core Coursework:</b> Data Structures &amp; Algorithms, OOP Software Engineering, RDBMS (3NF), Computer Networks, Operating Systems.",
        ParagraphStyle('Coursework', parent=body_style, fontSize=8.0, leading=10.2, textColor=TEXT_MUTED)
    ))
    story.append(Spacer(1, 2))
    story.append(make_header_table(
        "<b>Bachelor of Computer Applications (BCA)</b>",
        "2022 – 2025",
        "Undergraduate Degree in Computer Applications &bull; 3-Member Capstone Delivery"
    ))
    story.append(Spacer(1, 3))

    # 4. TECHNICAL SKILLS
    story.append(Paragraph("TECHNICAL SKILLS", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.6, color=LINE_COLOR, spaceBefore=0, spaceAfter=2.5))
    skills_data = [
        [Paragraph("Languages:", skill_label), Paragraph("Java, Kotlin, Python, C++, JavaScript (ES6+), PHP, SQL", skill_val)],
        [Paragraph("Web &amp; Mobile:", skill_label), Paragraph("Android SDK (Room/SQLite), Django, Spring Boot, Node.js, Express, HTML5, CSS3, REST APIs", skill_val)],
        [Paragraph("Databases &amp; ML:", skill_label), Paragraph("MySQL (3NF), PostgreSQL, MongoDB, Scikit-Learn, Pandas, NumPy", skill_val)],
        [Paragraph("Cloud &amp; Tools:", skill_label), Paragraph("Firebase Hosting, Git, GitHub, Docker, Linux / Shell, Android Studio, VS Code", skill_val)],
    ]
    skills_table = Table(skills_data, colWidths=[105, 443])
    skills_table.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 0.8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 0.8),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
    ]))
    story.append(skills_table)
    story.append(Spacer(1, 3))

    # 5. TECHNICAL PROJECTS
    story.append(Paragraph("TECHNICAL PROJECTS", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.6, color=LINE_COLOR, spaceBefore=0, spaceAfter=2.5))

    story.append(make_header_table(
        "<b>FreshCart — Mobile Grocery Delivery &amp; Admin Suite</b> &nbsp;|&nbsp; <font color='#1D4ED8'>Android, Java, Kotlin, Room/SQLite</font>",
        "08/2026 – 09/2026",
        "Android Lead &bull; Customer App &amp; Companion Admin Support App (github.com/AshokMendonsa)"
    ))
    story.append(Paragraph("&bull; Built MVVM Android storefront and companion admin app with instant catalog search and offline-resilient SQLite/Room cart persistence.", bullet_style))
    story.append(Paragraph("&bull; Synchronized REST inventory endpoints on background threads for stock validation and coordinated PR merges via Git.", bullet_style))
    story.append(Spacer(1, 2))

    story.append(make_header_table(
        "<b>Bespoke Furniture E-Commerce Web Platform</b> &nbsp;|&nbsp; <font color='#1D4ED8'>PHP (PDO), MySQL (3NF), Python, JS</font>",
        "01/2026 – 02/2026",
        "Independent Full-Stack Project &bull; Relational Modeling &amp; Batch Automation"
    ))
    story.append(Paragraph("&bull; Built full-stack storefront with session auth, parameterized PDO queries, and a 3NF MySQL schema with foreign-key constraints.", bullet_style))
    story.append(Paragraph("&bull; Wrote Python batch scripts to validate CSV product feeds and automate catalog ingestion.", bullet_style))
    story.append(Spacer(1, 2))

    story.append(make_header_table(
        "<b>Freelancer Job Board &amp; Hiring Portal</b> &nbsp;|&nbsp; <font color='#1D4ED8'>Python, Django, MongoDB, JavaScript</font>",
        "BCA Capstone",
        "Collaborative 3-Developer Team Project &bull; Role-Based Marketplace"
    ))
    story.append(Paragraph("&bull; Built separate client and freelancer workflows in Django backed by MongoDB collections for listings, skill tags, and proposals.", bullet_style))
    story.append(Spacer(1, 2))

    story.append(make_header_table(
        "<b>EduPulse AI — Academic Risk &amp; Pattern Detection</b> &nbsp;|&nbsp; <font color='#1D4ED8'>Python, Scikit-Learn, Pandas</font>",
        "11/2026",
        "Data Mining &amp; Predictive Decision-Support Pipeline"
    ))
    story.append(Paragraph("&bull; Processed 5,000+ assessment records with Pandas/NumPy and evaluated Scikit-Learn classifiers via K-Fold cross-validation.", bullet_style))
    story.append(Spacer(1, 3))

    # 6. CERTIFICATIONS (NPTEL)
    story.append(Paragraph("CERTIFICATIONS (NPTEL / SWAYAM)", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.6, color=LINE_COLOR, spaceBefore=0, spaceAfter=2.5))
    story.append(Paragraph(
        "&bull; <b>Generative AI for Computer Vision (ELITE — 91% Consolidated)</b> &bull; IIT Guwahati (Jul–Oct 2026, 12 weeks, 4 credits) &bull; "
        "Assignments: 25/25, Exam: 66/75 &bull; Roll No: NPTEL26CS104S967000190",
        bullet_style
    ))
    story.append(Paragraph(
        "&bull; <b>Cloud Computing (ELITE — 61% Consolidated)</b> &bull; IIT Kharagpur (Jan–Apr 2026, 12 weeks, 4 credits) &bull; "
        "Assignments: 24.69/25, Exam: 36.71/75 &bull; Roll No: NPTEL26CS55S1067700173",
        bullet_style
    ))
    story.append(Paragraph(
        "&bull; <b>MS Office Suite &amp; Tally Accounting</b> &bull; Word, Excel modeling, PowerPoint reporting, and Tally workflows",
        bullet_style
    ))
    story.append(Spacer(1, 2))

    # 7. LANGUAGES & INTERESTS
    story.append(Paragraph("LANGUAGES &amp; INTERESTS", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.6, color=LINE_COLOR, spaceBefore=0, spaceAfter=2.5))
    extra_data = [
        [Paragraph("Languages:", skill_label), Paragraph("English (Professional), Kannada (Native), Konkani (Native), Tulu (Native), Japanese (JLPT N5)", skill_val)],
        [Paragraph("Interests:", skill_label), Paragraph("Photography, Video Editing, 3D/UI Design, Hiking, Open-Source &amp; DSA", skill_val)],
    ]
    extra_table = Table(extra_data, colWidths=[105, 443])
    extra_table.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 0.8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 0.8),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
    ]))
    story.append(extra_table)

    doc.build(story)
    print(f"Generated resume successfully at: {output_pdf_path}")

if __name__ == '__main__':
    out_path = r"C:\Users\ashok\Downloads\portfolio\Ashok_Mendonsa_Resume.pdf"
    create_resume(out_path)
    copy_path = r"C:\Users\ashok\Downloads\Ashok_Mendonsa_Resume.pdf"
    shutil.copyfile(out_path, copy_path)
    print(f"Copied to {copy_path}")
