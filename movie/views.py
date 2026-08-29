from django.shortcuts import render, redirect
from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from contact.models import Contact, Booking, Book

# ---------------- LOGIN VIEW ----------------
def login_view(request):
    if request.user.is_authenticated:
        return redirect('home')   # keep this if you want to block login page for logged in users

    if request.method == "POST":
        username = request.POST.get("username")
        password = request.POST.get("password")
        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            return redirect('home')
        else:
            messages.error(request, "Invalid username or password")

    return render(request, "login.html")


# ---------------- SIGNUP VIEW ----------------
def signup_view(request):
    if request.user.is_authenticated:
        return redirect('home')   # block signup page for logged in users

    if request.method == "POST":
        username = request.POST.get("username")
        email = request.POST.get("email")
        password = request.POST.get("password")
        password2 = request.POST.get("password2")

        if password != password2:
            messages.error(request, "Passwords do not match")
        elif User.objects.filter(username=username).exists():
            messages.error(request, "Username already exists")
        else:
            user = User.objects.create_user(username=username, email=email, password=password)
            user.save()
            messages.success(request, "Account created! Please login.")
            return redirect('login')

    return render(request, "signup.html")






# ---------------- LOGOUT VIEW ----------------
def logout_view(request):
    logout(request)
    messages.success(request, "You have been logged out")
    return redirect('login')


# ---------------- HOME PAGE ----------------
@login_required(login_url='login')
def home(request):
    return render(request, "home.html")


# ---------------- ABOUT PAGE ----------------
@login_required(login_url='login')
def about(request):
    return render(request, "about.html")


# ---------------- MOVIES PAGE ----------------
@login_required(login_url='login')
def movies(request):
    return render(request, "movies.html")


# ---------------- CONTACT PAGE ----------------
@login_required(login_url='login')
def contact(request):
    if request.method == "POST":
        name = request.POST.get("name")
        email = request.POST.get("email")
        message = request.POST.get("message")

        if name and email and message:
            Contact.objects.create(name=name, email=email, message=message)
            messages.success(request, "Your message has been sent")
            return redirect('contact')
        else:
            messages.error(request, "All fields are required")

    return render(request, "contact.html")


# ---------------- BOOKING VIEW ----------------
@login_required(login_url='login')
def booking(request):
    if request.method == 'POST':
        user = request.user
        movie = request.POST.get('movie')
        seats = request.POST.get('seats')  # string like "A1,A2"
        if movie and seats:
            Booking.objects.create(user=user, movie=movie, seats=seats)
            messages.success(request, 'Booking successful')
            return redirect('booking')
        else:
            messages.error(request, 'Please select a movie and seats')

    category = request.GET.get('category', '')
    context = {'category': category}
    return render(request, 'booking.html', context)


# ---------------- BOOK VIEW ----------------
@login_required(login_url='login')
def book(request):
    movie_name = request.GET.get('movie', '')
    price_val = request.GET.get('price', '')

    if request.method == 'POST':
        user = request.user
        movie = request.POST.get('movie') or movie_name
        price = request.POST.get('price') or price_val
        userName = request.POST.get('userName')
        userEmail = request.POST.get('userEmail')
        userPhone = request.POST.get('userPhone')
        seats = request.POST.get('seats', '')  # <-- get selected seats

        if movie:
            try:
                price = float(price)
            except ValueError:
                price = 0

            Book.objects.create(
                user=user,
                movie=movie,
                price=price,
                seats=seats,      # <-- save seats here
                userName=userName,
                userEmail=userEmail,
                userPhone=userPhone
            )
            # messages.success(request, 'Ticket booked successfully')
            # return redirect('book')
            messages.success(request, "Ticket booked successfully")
            return redirect(f"/book/?movie={movie}&price={price}")  # or redirect to 'home'

        else:
            messages.error(request, 'No movie selected')

    context = {'movie': movie_name, 'price': price_val}
    return render(request, 'book.html', context)









