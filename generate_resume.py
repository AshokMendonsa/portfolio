import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable, ListFlowable, ListItem
)

def create_resume(output_pdf_path):
    # Letter size: 612 x 792 pt
    # Margins: 28 pt (~0.39 in) top/bottom, 32 pt (~0.44 in) left/right
    # Printable height: 792 - 56 = 736 pt
    doc = SimpleDocTemplate(
        output_pdf_path,
        pagesize=letter,
        leftMargin=32,
        rightMargin=32,
        topMargin=26,
        bottomMargin=26
    )

    styles = getSampleStyleSheet()

    # Custom palette
    PRIMARY = colors.HexColor('#0F172A')       # Slate 900
    ACCENT = colors.HexColor('#1D4ED8')        # Blue 700
    TEXT_DARK = colors.HexColor('#1E293B')     # Slate 800
    TEXT_MUTED = colors.HexColor('#475569')    # Slate 600
    LINE_COLOR = colors.HexColor('#CBD5E1')    # Slate 300
    LINE_MAIN = colors.HexColor('#0F172A')     # Header rule

    # Typography styles
    name_style = ParagraphStyle(
        'NameStyle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=22,
        textColor=PRIMARY,
        alignment=1, # Center
        spaceAfter=2
    )

    title_style = ParagraphStyle(
        'TitleStyle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=12,
        textColor=ACCENT,
        alignment=1, # Center
        spaceAfter=4
    )

    contact_style = ParagraphStyle(
        'ContactStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11,
        textColor=TEXT_MUTED,
        alignment=1, # Center
        spaceAfter=6
    )

    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=11,
        textColor=PRIMARY,
        spaceBefore=5,
        spaceAfter=3,
        textTransform='uppercase'
    )

    body_style = ParagraphStyle(
        'BodyStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.6,
        leading=11.4,
        textColor=TEXT_DARK
    )

    summary_style = ParagraphStyle(
        'SummaryStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.6,
        leading=11.6,
        textColor=TEXT_DARK,
        alignment=4 # Justify
    )

    job_title_left = ParagraphStyle(
        'JobTitleLeft',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.2,
        leading=11.5,
        textColor=PRIMARY
    )

    job_date_right = ParagraphStyle(
        'JobDateRight',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.4,
        leading=11.5,
        textColor=TEXT_MUTED,
        alignment=2 # Right
    )

    sub_left = ParagraphStyle(
        'SubLeft',
        parent=styles['Normal'],
        fontName='Helvetica-Oblique',
        fontSize=8.4,
        leading=10.5,
        textColor=TEXT_MUTED
    )

    bullet_style = ParagraphStyle(
        'BulletStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.2,
        textColor=TEXT_DARK,
        leftIndent=10,
        firstLineIndent=-10,
        spaceAfter=1.8
    )

    skill_label = ParagraphStyle(
        'SkillLabel',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=11.2,
        textColor=PRIMARY
    )

    skill_val = ParagraphStyle(
        'SkillVal',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.2,
        textColor=TEXT_DARK
    )

    story = []

    # 1. HEADER
    story.append(Paragraph("ASHOK MENDONSA", name_style))
    story.append(Paragraph("Software Engineer &bull; Full-Stack &amp; Android Developer &bull; MCA Scholar", title_style))
    
    contact_text = (
        'Udupi, Karnataka, India &nbsp;|&nbsp; '
        '<font color="#1D4ED8"><a href="mailto:ashokmendonsa.mca.2025@pim.ac.in">ashokmendonsa.mca.2025@pim.ac.in</a></font> &nbsp;|&nbsp; '
        '<font color="#1D4ED8"><a href="https://linkedin.com/in/ashokmendonsa">linkedin.com/in/ashokmendonsa</a></font> &nbsp;|&nbsp; '
        '<font color="#1D4ED8"><a href="https://github.com/ashok123m">github.com/ashok123m</a></font>'
    )
    story.append(Paragraph(contact_text, contact_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=PRIMARY, spaceBefore=0, spaceAfter=4))

    # 2. PROFESSIONAL SUMMARY
    story.append(Paragraph("PROFESSIONAL SUMMARY", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.6, color=LINE_COLOR, spaceBefore=0, spaceAfter=3))
    summary_text = (
        "Motivated <b>Software Engineer</b> and MCA postgraduate scholar at Poornaprajna Institute of Management (PIM) "
        "with solid foundations in Data Structures &amp; Algorithms, Object-Oriented Software Engineering, and relational database design. "
        "Hands-on experience developing native Android applications and responsive full-stack web platforms with secure transaction handling, "
        "database synchronization, and automated Python data processing. Adept in agile team collaboration with Git and dedicated to "
        "building performant, user-centric software solutions."
    )
    story.append(Paragraph(summary_text, summary_style))
    story.append(Spacer(1, 3))

    # 3. EDUCATION
    story.append(Paragraph("EDUCATION", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.6, color=LINE_COLOR, spaceBefore=0, spaceAfter=3))
    
    edu_table_data = [
        [
            Paragraph("<b>Poornaprajna Institute of Management (PIM)</b>", job_title_left),
            Paragraph("10/2025 – 10/2027 (Expected)", job_date_right)
        ],
        [
            Paragraph("Master of Computer Applications (MCA) &bull; Udupi, Karnataka", sub_left),
            Paragraph("", job_date_right)
        ]
    ]
    edu_table = Table(edu_table_data, colWidths=[400, 148])
    edu_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 1),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(edu_table)
    
    coursework_text = (
        "<b>Core Coursework:</b> Advanced Data Structures &amp; Algorithms, Object-Oriented Software Engineering, "
        "Relational Database Management Systems (RDBMS), Computer Networks, Full-Stack Web Development, Operating Systems."
    )
    story.append(Paragraph(coursework_text, ParagraphStyle('Coursework', parent=body_style, fontSize=8.2, leading=10.5, textColor=TEXT_MUTED)))
    story.append(Spacer(1, 4))

    # 4. TECHNICAL SKILLS
    story.append(Paragraph("TECHNICAL SKILLS", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.6, color=LINE_COLOR, spaceBefore=0, spaceAfter=3))
    
    skills_data = [
        [Paragraph("Programming Languages:", skill_label), Paragraph("Java, Python, C++, JavaScript (ES6+), Kotlin, PHP, SQL", skill_val)],
        [Paragraph("Web &amp; Backend Dev:", skill_label), Paragraph("HTML5, CSS3, Node.js, Express.js, RESTful APIs, AJAX, Responsive Web Design", skill_val)],
        [Paragraph("Databases &amp; Storage:", skill_label), Paragraph("MySQL, PostgreSQL, MongoDB, Relational Schema Design, Normalization (3NF)", skill_val)],
        [Paragraph("Tools &amp; Engineering:", skill_label), Paragraph("Git, GitHub, Linux / Shell, Android Studio, VS Code, OOP Design, Algorithms (DSA)", skill_val)],
    ]
    skills_table = Table(skills_data, colWidths=[130, 418])
    skills_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 1),
        ('BOTTOMPADDING', (0,0), (-1,-1), 1),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(skills_table)
    story.append(Spacer(1, 4))

    # 5. TECHNICAL PROJECTS
    story.append(Paragraph("TECHNICAL PROJECTS", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.6, color=LINE_COLOR, spaceBefore=0, spaceAfter=3))

    # Project 1: Mobile Grocery Delivery Application
    p1_header = [
        [
            Paragraph("<b>Mobile Grocery Delivery Application</b> &nbsp;|&nbsp; <font color='#1D4ED8'><b>Android, Java, Kotlin, SQLite, REST</b></font>", job_title_left),
            Paragraph("08/2026 – 09/2026", job_date_right)
        ],
        [
            Paragraph("Collaborative Team Project &bull; Native Android E-Commerce &amp; Logistics", sub_left),
            Paragraph("", job_date_right)
        ]
    ]
    t1 = Table(p1_header, colWidths=[415, 133])
    t1.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 1),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(t1)
    story.append(Paragraph("&bull; <b>Client-Side Architecture:</b> Collaborated with a cross-functional engineering team to develop a native Android grocery app featuring instant product filtering, category navigation, and real-time shopping cart state management.", bullet_style))
    story.append(Paragraph("&bull; <b>Data Validation &amp; Inventory Sync:</b> Integrated database endpoints and local SQLite caches to handle live stock synchronization, quantity validation, and secure checkout transaction workflows.", bullet_style))
    story.append(Paragraph("&bull; <b>Version Control &amp; Agile Collaboration:</b> Utilized Git for version control across agile sprints; established structured branch-merge conventions, reviewed pull requests, and maintained clean codebase standards.", bullet_style))
    story.append(Spacer(1, 3))

    # Project 2: Bespoke Furniture E-Commerce Web Application
    p2_header = [
        [
            Paragraph("<b>Bespoke Furniture E-Commerce Web Platform</b> &nbsp;|&nbsp; <font color='#1D4ED8'><b>PHP, JavaScript, Python, MySQL</b></font>", job_title_left),
            Paragraph("01/2026 – 02/2026", job_date_right)
        ],
        [
            Paragraph("Independent Full-Stack Engineering Project &bull; Production-Style Web App", sub_left),
            Paragraph("", job_date_right)
        ]
    ]
    t2 = Table(p2_header, colWidths=[415, 133])
    t2.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 1),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(t2)
    story.append(Paragraph("&bull; <b>Full-Stack Implementation:</b> Architected and deployed an end-to-end furniture e-commerce website from scratch featuring dynamic catalog rendering, responsive UI, and persistent session carts.", bullet_style))
    story.append(Paragraph("&bull; <b>Backend Security &amp; Transactions:</b> Built modular PHP backend controllers with prepared SQL statements, input sanitization, and session-based authentication to secure customer orders against injection vulnerabilities.", bullet_style))
    story.append(Paragraph("&bull; <b>Automated Data Pipeline:</b> Engineered Python utility scripts for catalog ingestion, schema verification, and automated batch updates, substantially streamlining database maintenance.", bullet_style))
    story.append(Spacer(1, 3))

    # Project 3: EduPulse AI - Learning Pattern Detection System
    p3_header = [
        [
            Paragraph("<b>EduPulse AI — Academic Risk &amp; Pattern Detection Platform</b> &nbsp;|&nbsp; <font color='#1D4ED8'><b>Python, Data Mining, ML</b></font>", job_title_left),
            Paragraph("11/2026", job_date_right)
        ],
        [
            Paragraph("Academic Decision-Support Architecture &amp; System Specification", sub_left),
            Paragraph("", job_date_right)
        ]
    ]
    t3 = Table(p3_header, colWidths=[415, 133])
    t3.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('BOTTOMPADDING', (0,0), (-1,-1), 1),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(t3)
    story.append(Paragraph("&bull; <b>Decision-Support Architecture:</b> Designed system architecture for a centralized analytical platform engineered to monitor, evaluate, and predict student academic performance variations and risk factors.", bullet_style))
    story.append(Paragraph("&bull; <b>Feature Extraction &amp; Stratification:</b> Formulated predictive data mining workflows and risk stratification algorithms across multi-metric evaluation datasets to support early academic intervention.", bullet_style))
    story.append(Spacer(1, 4))

    # 6. LANGUAGES & INTERESTS
    story.append(Paragraph("LANGUAGES &amp; ADDITIONAL INTERESTS", section_heading))
    story.append(HRFlowable(width="100%", thickness=0.6, color=LINE_COLOR, spaceBefore=0, spaceAfter=3))

    extra_data = [
        [
            Paragraph("<b>Communication Languages:</b>", skill_label),
            Paragraph("English (Professional Fluency), Kannada (Native), Konkani (Native / Bilingual), Tulu (Native), Japanese (Elementary / JLPT N5)", skill_val)
        ],
        [
            Paragraph("<b>Technical &amp; Creative:</b>", skill_label),
            Paragraph("UI/UX &amp; 3D Modeling, Open-Source Software, Technical Photography, Algorithm Problem Solving", skill_val)
        ]
    ]
    extra_table = Table(extra_data, colWidths=[130, 418])
    extra_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('TOPPADDING', (0,0), (-1,-1), 1),
        ('BOTTOMPADDING', (0,0), (-1,-1), 1),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(extra_table)

    # Build PDF
    doc.build(story)
    print(f"Generated resume successfully at: {output_pdf_path}")

if __name__ == '__main__':
    out_path = r"C:\Users\ashok\Downloads\portfolio\Ashok_Mendonsa_Resume.pdf"
    create_resume(out_path)
    # Also update C:\Users\ashok\Downloads\Ashok_Mendonsa_Resume.pdf
    copy_path = r"C:\Users\ashok\Downloads\Ashok_Mendonsa_Resume.pdf"
    import shutil
    shutil.copyfile(out_path, copy_path)
    print(f"Copied to {copy_path}")
