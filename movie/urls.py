# from django.contrib import admin
# from django.urls import path
# from movie import views

# urlpatterns = [
#     # Admin
#     path('admin/', admin.site.urls),

#  path('', views.signup_view, name="signup"),
# path('login/', views.login_view, name="login"),
# path('logout/', views.logout_view, name="logout"),


#     # Main Pages
#     path('home/', views.home, name="home"),
#     path('about/', views.about, name="about"),
#     path('movies/', views.movies, name="movies"),
#     path('contact/', views.contact, name="contact"),

#     # Booking
#     path('booking/', views.booking, name="booking"),
#     path('book/', views.book, name="book"),
# ]

from django.contrib import admin
from django.urls import path
from movie import views

urlpatterns = [
    # Admin
    path('admin/', admin.site.urls),

    # Authentication
    path('', views.signup_view, name="signup"),   # Default page: signup first
    path('login/', views.login_view, name="login"),
    path('logout/', views.logout_view, name="logout"),

    # Main Pages (require login)
    path('home/', views.home, name="home"),
    path('about/', views.about, name="about"),
    path('movies/', views.movies, name="movies"),
    path('contact/', views.contact, name="contact"),

    # Booking
    path('booking/', views.booking, name="booking"),
    path('book/', views.book, name="book"),
]










