from django.db import models

# Create your models here.
class Category(models.Model):
    cat_name = models.CharField(max_length=50)

    def __str__(self):
        return self.cat_name
    
class Blog(models.Model):
    blog_title = models.CharField(max_length=100)
    blog_desc = models.TextField()
    blog_cat = models.ForeignKey(Category,on_delete=models.CASCADE,related_name="blogs")
    blog_author = models.CharField(max_length=100)
    blog_img = models.ImageField(upload_to="media/")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.blog_title
    
class Review(models.Model):
    blog = models.ForeignKey(Blog,on_delete=models.CASCADE,related_name="reviews")
    review_name = models.CharField(max_length=100)
    review_rating = models.FloatField()
    review_msg = models.TextField()
    review_created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.review_name
