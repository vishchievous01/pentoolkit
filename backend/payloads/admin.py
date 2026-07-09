from django.contrib import admin
from .models import PayloadTemplate, UserPayload

@admin.register(PayloadTemplate)
class PayloadTemplateAdmin(admin.ModelAdmin):
    list_display = ('name', 'vulnerability_type', 'difficulty', 'created_at')
    list_filter = ('vulnerability_type', 'difficulty')
    search_fields = ('name', 'description')
    ordering = ('-created_at',)

@admin.register(UserPayload)
class UserPayloadAdmin(admin.ModelAdmin):
    list_display = ('name', 'user', 'vulnerability_type', 'created_at')
    list_filter = ('vulnerability_type', 'user')
    search_fields = ('name', 'user__username')
    ordering = ('-created_at',)