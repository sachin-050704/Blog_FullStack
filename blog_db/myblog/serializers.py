from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Category, Blog, Review

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['first_name','last_name','username','email','password']
        extra_kwargs = {
            'password': {'write_only': True}
        }

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'

class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = '__all__'

class BlogSerializer(serializers.ModelSerializer):
    # blog_cat = serializers.StringRelatedField()
    reviews = ReviewSerializer(many=True, read_only=True)
    class Meta:
        model = Blog
        fields = '__all__'