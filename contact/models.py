from django.db import models
from django.contrib.auth.models import User


class Contact(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.email}"


class Booking(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    movie = models.CharField(max_length=200)
    seats = models.CharField(max_length=200)  # Using string to store seats
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.movie} ({self.seats})"


class Book(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    movie = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    seats = models.CharField(max_length=200, blank=True, null=True)  # <-- Add this line
    userName = models.CharField(max_length=100, blank=True, null=True)
    userEmail = models.EmailField(blank=True, null=True)
    userPhone = models.CharField(max_length=15, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.movie} (${self.price})"




