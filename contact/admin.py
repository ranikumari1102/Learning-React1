from django.contrib import admin
from .models import Contact, Booking, Book

@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'message', 'created_at')
    search_fields = ('name', 'email', 'message')

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ('user', 'movie', 'seats', 'created_at')
    list_filter = ('movie', 'created_at')
    search_fields = ('user__username', 'movie')

@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ('user', 'movie', 'price', 'seats', 'userName', 'userEmail', 'userPhone', 'created_at')  # <-- added seats
    list_filter = ('movie', 'created_at')
    search_fields = ('user__username', 'movie', 'userName', 'userEmail', 'userPhone')


    