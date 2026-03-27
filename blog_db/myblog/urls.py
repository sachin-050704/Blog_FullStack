from django.urls import path
from .views import *

urlpatterns = [
    path('register/', register_page),
    path('blogs/', blog_list),
    path('category/', cat_list),
    path('blogadd/', blog_add),
    path('reviewadd/', review_add),
    path('blogupd/<id>', blog_update),
    path('blogdel/<id>', blog_delete),
]