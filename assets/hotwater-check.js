/* Winter hot-water check for walkintubny.com. Plain math, no data leaves the page. */
(function () {
  var f = document.getElementById('hwForm'), out = document.getElementById('hwOut');
  if (!f || !out) { return; }
  function num(id) { var v = parseFloat(document.getElementById(id).value); return isNaN(v) ? null : v; }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var tank = num('hwTank'), set = num('hwSet'), inlet = num('hwIn'), bath = num('hwBath'), fill = num('hwFill');
    if ([tank, set, inlet, bath, fill].some(function (v) { return v === null || v <= 0; })) {
      out.innerHTML = '<p class="err">Please fill in every box with a number.</p>'; return;
    }
    if (bath <= inlet) { out.innerHTML = '<p class="err">The bath temperature has to be warmer than the cold water.</p>'; return; }
    if (set <= bath) { out.innerHTML = '<p class="err">The tank setting has to be hotter than the bath you want. Check the label on your heater.</p>'; return; }
    var hotShare = (bath - inlet) / (set - inlet);          /* share of the bath that must come from the tank */
    var usableHot = tank * 0.7;                              /* planning assumption, stated on the page */
    var bathGallons = usableHot / hotShare;                  /* comfortable bath water one full tank can make */
    var hotNeeded = fill * hotShare;
    var pct = Math.round(bathGallons / fill * 100);
    var msg = '<p><strong>About ' + Math.round(bathGallons) + ' gallons</strong> of ' + bath + '&deg;F bath water from a full ' + tank + '-gallon tank, when the cold water is ' + inlet + '&deg;F.</p>' +
      '<p>Your tub needs about ' + Math.round(fill) + ' gallons, and about ' + Math.round(hotNeeded) + ' of those come from the tank.</p>';
    if (pct >= 115) { msg += '<p class="ok">Good margin. One full tank should cover this bath, even in winter.</p>'; }
    else if (pct >= 100) { msg += '<p>Tight but workable. Bathe when nobody has just showered or run the dishwasher.</p>'; }
    else { msg += '<p class="err">Likely short in winter (about ' + pct + ' percent of what the bath needs). Talk to your plumber about a larger tank, a higher setting with an anti-scald valve, or an in-line heater.</p>'; }
    out.innerHTML = msg;
  });
})();
