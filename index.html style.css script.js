<!DOCTYPE html>
<html>
<head>
  <title>UP Sampurna Jankari</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
  <h1>UP Sampurna Jankari Portal</h1>
  <p>Complete Information About Uttar Pradesh</p>
</header>

<section class="hero">
  <h2>Explore Uttar Pradesh</h2>
  <p>History | Geography | Districts | Tourism | Government</p>
  <button onclick="explore()">Explore Now</button>
</section>

<section class="cards">
  <div class="card">75 Districts</div>
  <div class="card">Tourist Places</div>
  <div class="card">Government Data</div>
  <div class="card">Current Affairs</div>
</section>

<footer>
  <p>© 2026 Shiksha IAS Pathshala</p>
</footer>

<script src="script.js"></script>
</body>
</html>
body {
  margin: 0;
  font-family: Arial;
  background: #f4f4f4;
  text-align: center;
}

header {
  background: darkblue;
  color: white;
  padding: 20px;
}

.hero {
  padding: 40px;
  background: linear-gradient(to right, orange, white, green);
}

button {
  padding: 10px 20px;
  border: none;
  background: darkblue;
  color: white;
  cursor: pointer;
}

.cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  padding: 20px;
}

.card {
  background: white;
  padding: 20px;
  box-shadow: 0 0 10px gray;
}

footer {
  background: darkblue;
  color: white;
  padding: 10px;
  }
function explore() {
  alert("Welcome to UP Portal 🚀");
  }
