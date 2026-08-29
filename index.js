// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));

// static files
app.use(express.static('public'));

// home page
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// Timestamp API
app.get("/api/:date?", function (req, res) {
  var date;

  if (!req.params.date) {
    // No date provided: use current time
    date = new Date();
  } else if (/^\d+$/.test(req.params.date)) {
    // Unix timestamp
    date = new Date(Number(req.params.date));
  } else {
    // Date string
    date = new Date(req.params.date);
  }

  // Invalid date
  if (isNaN(date.getTime())) {
    return res.json({
      error: "Invalid Date"
    });
  }

  // Valid date
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// Listen on port
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});