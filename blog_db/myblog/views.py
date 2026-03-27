from django.shortcuts import render
from .serializers import UserSerializer, BlogSerializer,CategorySerializer,ReviewSerializer
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view,APIView,permission_classes
from rest_framework.permissions import AllowAny
from .models import *

# Create your views here.
@api_view(['POST'])
@permission_classes([AllowAny])
def register_page(request):
    if request.method == 'POST':
        serializer = UserSerializer(data = request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"Message":"Registration Successful"},status=status.HTTP_201_CREATED)
        return Response({"Message":"Something went wrong"},status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def blog_list(request):
    blog = Blog.objects.all().prefetch_related('reviews')
    serializer = BlogSerializer(blog,many=True)
    return Response(serializer.data,status=status.HTTP_200_OK)

@api_view(['GET'])
def cat_list(request):
    cat = Category.objects.all()
    serializer = CategorySerializer(cat,many=True)
    return Response(serializer.data,status=status.HTTP_200_OK)

@api_view(['POST'])
@permission_classes([AllowAny])
def blog_add(request):
    if request.method == 'POST':
        serializer  = BlogSerializer(data = request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data,status=status.HTTP_201_CREATED)
        return Response({"Message":"Something went wrong"},status=status.HTTP_400_BAD_REQUEST)
    
@api_view(['POST'])
@permission_classes([AllowAny])
def review_add(request):
    if request.method == 'POST':
        serializer  = ReviewSerializer(data = request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data,status=status.HTTP_201_CREATED)
        return Response({"Message":"Something went wrong"},status=status.HTTP_400_BAD_REQUEST)

@api_view(['PATCH'])
@permission_classes([AllowAny])
def blog_update(request,id):
    try:
        blog = Blog.objects.get(id=id)
        serializer  = BlogSerializer(blog,data = request.data,partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data,status=status.HTTP_201_CREATED)
        return Response({"Message":"Something went wrong"},status=status.HTTP_400_BAD_REQUEST)
    except Blog.DoesNotExist:
        return Response({"error": "Blog not found"}, status=status.HTTP_404_NOT_FOUND)


@api_view(['DELETE'])
@permission_classes([AllowAny])
def blog_delete(request, id):
    try:
        blog = Blog.objects.get(id=id)
        blog.delete()
        return Response({"message": "Blog deleted successfully"}, status=status.HTTP_200_OK)
    
    except Blog.DoesNotExist:
        return Response({"error": "Blog not found"}, status=status.HTTP_404_NOT_FOUND)