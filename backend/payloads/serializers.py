from rest_framework import serializers
from .models import PayloadTemplate, UserPayload
from django.contrib.auth.models import User


class PayloadTemplateSerializer(serializers.ModelSerializer):
    class Meta:
        model = PayloadTemplate
        fields = [
            'id', 'name', 'vulnerability_type', 'description',
            'template_code', 'parameters', 'language', 'difficulty',
            'created_at'
        ]


class UserPayloadSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = UserPayload
        fields = [
            'id', 'username', 'name', 'payload_code',
            'vulnerability_type', 'notes', 'created_at'
        ]

    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)


class PayloadGenerationSerializer(serializers.Serializer):
    parameters = serializers.JSONField()
    export_format = serializers.ChoiceField(
        choices=['html', 'python', 'bash'],
        default='html'
    )