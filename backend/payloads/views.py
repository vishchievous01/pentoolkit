from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from .models import PayloadTemplate, UserPayload
from .serializers import PayloadTemplateSerializer, UserPayloadSerializer, PayloadGenerationSerializer


class PayloadTemplateViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = PayloadTemplate.objects.all()
    serializer_class = PayloadTemplateSerializer
    permission_classes = [AllowAny]

    @action(detail=True, methods=['post'])
    def generate(self, request, pk=None):
        template = self.get_object()
        serializer = PayloadGenerationSerializer(data=request.data)

        if serializer.is_valid():
            parameters = serializer.validated_data['parameters']
            payload_code = template.template_code

            # Replace placeholders with parameters
            for key, value in parameters.items():
                placeholder = f"{{{{ {key} }}}}"
                payload_code = payload_code.replace(placeholder, str(value))

            return Response({
                'template_id': template.id,
                'template_name': template.name,
                'vulnerability_type': template.vulnerability_type,
                'payload_code': payload_code,
                'parameters_used': parameters,
            }, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UserPayloadViewSet(viewsets.ModelViewSet):
    serializer_class = UserPayloadSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return UserPayload.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)