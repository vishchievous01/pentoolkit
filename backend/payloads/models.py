from django.db import models
from django.contrib.auth.models import User


class PayloadTemplate(models.Model):
    VULNERABILITY_CHOICES = [
        ('csrf', 'CSRF (Cross-Site Request Forgery)'),
        ('xss', 'XSS (Cross-Site Scripting)'),
        ('sqli', 'SQL Injection'),
        ('lfi', 'Local File Inclusion'),
        ('xxe', 'XXE (XML External Entity)'),
        ('ssrf', 'SSRF (Server-Side Request Forgery)'),
        ('ssti', 'SSTI (Server-Side Template Injection)'),
        ('idor', 'IDOR (Insecure Direct Object References)'),
        ('cmdi', 'Command Injection'),
        ('path', 'Path Traversal'),
        ('race', 'Race Condition'),
    ]

    name = models.CharField(max_length=100)
    vulnerability_type = models.CharField(max_length=20, choices=VULNERABILITY_CHOICES)
    description = models.TextField()
    template_code = models.TextField()
    parameters = models.JSONField(default=dict)
    language = models.CharField(max_length=20, default='html')
    difficulty = models.CharField(max_length=10, default='easy')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} - {self.get_vulnerability_type_display()}"


class UserPayload(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='payloads')
    name = models.CharField(max_length=100)
    payload_code = models.TextField()
    vulnerability_type = models.CharField(max_length=20)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.username} - {self.name}"