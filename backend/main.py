from fastapi import FastAPI
from pydantic import BaseModel
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.orm import declarative_base, sessionmaker
from fastapi.middleware.cors import CORSMiddleware

import smtplib
from email.mime.text import MIMEText

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# DATABASE
DATABASE_URL = "sqlite:///./varbuzz.db"

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)

SessionLocal = sessionmaker(bind=engine)

Base = declarative_base()

# DATABASE TABLE
class Contact(Base):
    __tablename__ = "contacts"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String)
    email = Column(String)
    phone = Column(String)
    service = Column(String)
    message = Column(String)

# CREATE TABLE
Base.metadata.create_all(bind=engine)

# REQUEST MODEL
class ContactRequest(BaseModel):
    name: str
    email: str
    phone: str
    service: str
    message: str

# HOME API
@app.get("/")
def home():
    return {
        "message": "VAR Buzz Backend Running Successfully"
    }

# CONTACT API
@app.post("/contact")
def save_contact(data: ContactRequest):

    # DATABASE SAVE
    db = SessionLocal()

    entry = Contact(
        name=data.name,
        email=data.email,
        phone=data.phone,
        service=data.service,
        message=data.message
    )

    db.add(entry)
    db.commit()
    db.close()

    # EMAIL CONFIGURATION
    sender_email = "varbuzzsupport@gmail.com"
    sender_password = "YOUR_APP_PASSWORD"

    receiver_email = "varbuzzsupport@gmail.com"

    subject = "New VAR Buzz Contact Form Submission"

    body = f"""
    New Contact Form Submission

    Name: {data.name}

    Email: {data.email}

    Phone: {data.phone}

    Service: {data.service}

    Message:
    {data.message}
    """

    # EMAIL MESSAGE
    msg = MIMEText(body)

    msg["Subject"] = subject
    msg["From"] = sender_email
    msg["To"] = receiver_email

    # SEND EMAIL
    server = smtplib.SMTP("smtp.gmail.com", 587)

    server.starttls()

    server.login(sender_email, sender_password)

    server.sendmail(
        sender_email,
        receiver_email,
        msg.as_string()
    )

    server.quit()

    return {
        "success": True,
        "message": "Contact Form Submitted Successfully"
    }

# GET ALL CONTACTS
@app.get("/contacts")
def get_contacts():

    db = SessionLocal()

    contacts = db.query(Contact).all()

    db.close()

    return contacts