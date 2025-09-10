// Challenge 2: Speed Detector

function speeddetector(speed) {
    const speedlimit = 70;
    const pointsperexcess = 5;

    if (speed < 70) {
        console.log("Ok");
        return;
    }

    // get the excess speed
    const excessspeed = speed - speedlimit;
    const demeritpoints = Math.floor(excessspeed / pointsperexcess);
    console.log(`Demerit Points: ${demeritpoints}`);

    // More than 12 points. license suspended
    if (demeritpoints > 12) {
        console.log("License suspended");

    }
}
speeddetector(150)
