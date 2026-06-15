/*
 * Description: Drink Stall
 * Author: Victor Na
 * Date of Last Edit: 12/5/2025
 */


function setup() {
	createCanvas(windowWidth, windowHeight);
	background(134, 97, 88);
}

// store open/closed variable 
let storeOpen = 0;

// day variables
let day = 1;
let quota = 0;
let light = 75;
let time = 6;


// current screen view
let view = 0;

// stores the amount of cash
let cash = 0;
let earnedCash = 0;


// variables used to create the bills
let billsAmount = 0;
let billsOnHand = 0;


// considers if the user has currently taken an order
let order = 0;

// the customer's orders
let customerCupOrder = "";
let customerJuiceOrder = 0;


// customer movement
let customerX = 4000;
let customerY = 300;
let jumpTime = 0;
let jumpUpDown = 0;
let waitTime = 0;

// stores what is currently being held
let held = "";
let cupHeld = "";

// holds the coordinates of the cup
let cupHoldX = 0;
let cupHoldY = 0;

// blender variables
let blending = "";
let blenderX = 0;
let blenderTime = 0;

// current juice
let juiceColorR = 0;
let juiceColorG = 0;
let juiceColorB = 0;
let juice = "";


// shape colors
let color = 0;
let triangleColor = 1;
let squareColor = 1;
let circleColor = 1;
let rectangleColor = 1;
let triangle2Color = 1;
let circle2Color = 1;


// variables to reduce time between shape color changes
let shapeColorChangeCount = 0;
let shapeTimeKeep = 0;

function draw() {
	

// if current view is facing the customers
if (view == 0) {

	// background refresh
	background(134, 97, 88);
	
	// blue portion of the background 
	strokeWeight(1.2);
	fill(150 - light, 182 - light, 235 - light); 
	rect(windowWidth/22, windowHeight/10, windowWidth/1.1, windowHeight/1.5);

	
	// border between the sand and water, lines go left to right
	strokeWeight(1);
	fill(253, 237, 123);
	line(windowWidth/21.7, windowHeight/2.25, windowWidth/10, windowHeight/2.33);
	line(windowWidth/10, windowHeight/2.33, windowWidth/6, windowHeight/2.3);
	line(windowWidth/6, windowHeight/2.3, windowWidth/4, windowHeight/2.36);
	line(windowWidth/4, windowHeight/2.36, windowWidth/3, windowHeight/2.36);
	line(windowWidth/3, windowHeight/2.36, windowWidth/2.5, windowHeight/2.28);
	line(windowWidth/2.5, windowHeight/2.28, windowWidth/1.9, windowHeight/2.36);
	line(windowWidth/1.9, windowHeight/2.36, windowWidth/1.5, windowHeight/2.38);
	line(windowWidth/1.5, windowHeight/2.38, windowWidth/1.2, windowHeight/2.33);
	line(windowWidth/1.2, windowHeight/2.33, windowWidth/1.1, windowHeight/2.35);
	line(windowWidth/1.1, windowHeight/2.35, windowWidth/1.047, windowHeight/2.32);
	
	// coloring of the sand
	strokeWeight(0);
	quad(windowWidth/21.7, windowHeight/2.25, windowWidth/10, windowHeight/2.33, windowWidth/6, windowHeight/2.3, windowWidth/10, windowHeight/1.9);
	quad(windowWidth/6, windowHeight/2.3, windowWidth/4, windowHeight/2.36, windowWidth/3, windowHeight/2.36, windowWidth/20, windowHeight/1.9);
	quad(windowWidth/3, windowHeight/2.36, windowWidth/2.5, windowHeight/2.28, windowWidth/1.9, windowHeight/2.36, windowWidth/20, windowHeight/1.9);
	quad(windowWidth/1.9, windowHeight/2.36, windowWidth/1.5, windowHeight/2.38, windowWidth/1.2, windowHeight/2.33, windowWidth/20, windowHeight/1.9);
	quad(windowWidth/1.2, windowHeight/2.33, windowWidth/1.1, windowHeight/2.35, windowWidth/1.047, windowHeight/2.32, windowWidth/20, windowHeight/1.9);
	quad(windowWidth/1.1, windowHeight/2.35, windowWidth/1.048, windowHeight/2.32, windowWidth/1.048, windowHeight/1.9, windowWidth/1.5, windowHeight/2.2);
	
	rect(windowWidth/21.7, windowHeight/2.25, windowWidth/1.1014, windowHeight/3);
	strokeWeight(1);
	
	// press the "o" key to open the store
	if (keyIsPressed && storeOpen != 1) {
		if (key == "o" || key == "O") {

			// sets day variables
			storeOpen = 1;
			jumpTime = -50;
			time = 6;
			light = 75;
		}
	} 
	
	

	
	// customer movement code
	if (storeOpen == 1) {

		// if customer is not at the center of the screen, make it hop
		if (customerX != 725) {
			fill(255);
			rect(customerX, customerY, windowWidth/23, windowHeight/2.3);
			quad(customerX, customerY, customerX + windowWidth/23, customerY, customerX + windowWidth/37, customerY - windowHeight/25, customerX - windowWidth/72, customerY - windowHeight/25);
			quad(customerX - windowWidth/72, customerY - windowHeight/25, customerX, customerY, customerX, customerY + windowHeight/2.3, customerX - windowWidth/80, customerY + windowHeight/2.59);
	
			// jumpTime variable is used to make the customer stop after each hop
			if (jumpTime == 19) {
				jumpTime = 0;
			
			} else if (jumpTime > 12){
				customerX = customerX - 25;

				// if statements to make customer move up and down
				if (customerY <= 300 && customerY != 240 && jumpUpDown == 0 ) {
					customerY = customerY - 20;
			
				} else if (customerY => 240 && customerY != 300 && jumpUpDown == 1) {
					customerY = customerY + 20;
				}

				
				if (customerY == 240) {
					jumpUpDown = 1;
				} else if (customerY == 300) {
					jumpUpDown = 0;
				}
			}
	
			jumpTime = jumpTime + 1
		} else {

			// removes hopping customer and shows waiting customer
			customerY = 300;
			jumpUpDown = 0;
			jumpTime = 0;
			fill(255);
			rect(windowWidth/2.3039, windowHeight/2.9, windowWidth/9, windowHeight/2.3);
			quad(windowWidth/2.3039, windowHeight/2.9, windowWidth/2.3039 + windowWidth/9, windowHeight/2.9, windowWidth/2.3039 + windowWidth/9, windowHeight/2.9 - windowHeight/25, windowWidth/2.3039, windowHeight/2.9 - windowHeight/25);

			// shows exclamation mark if order was not taken
			if (order == 0) {
				fill(255, 0, 0);
				rect(windowWidth/2.08, windowHeight/7, windowWidth/70, windowHeight/10);
				square(windowWidth/2.08, windowHeight/4, windowWidth/70);
			}
			
			waitTime = waitTime + 1;

			// customer leaves once waitTime > 10000
			if (waitTime > 1000) {
				customerX = 724;
				waitTime = 0;
				order = 0;
			}
		} 

		// moves hopping customer back to right side of the screen 
		if (customerX < 0) {
			customerX = 3000;
		
		}
	}
	

	

	// The following rectangles are used to hide the customer when it leaves the middle view of the screen
	fill(134, 97, 88);
	strokeWeight(0);
	rect(0, 0, windowWidth/21.9, windowHeight);
	rect(windowWidth/22 + windowWidth/1.1, 0, windowWidth, windowHeight);

	// The following lines are used to recreate the border of the middle scene, as the rectangles above hide them
	strokeWeight(1);
	line(windowWidth/22, windowHeight/10, windowWidth/22, windowHeight/1.3);
	line(windowWidth/22 + windowWidth/1.1, windowHeight/10, windowWidth/22 + windowWidth/1.1, windowHeight/1.3);
	
	// darker brown at bottom
	fill(119, 87, 79);
	rect(windowWidth/15, windowHeight/1.25, windowWidth/1.16, windowWidth);
	
	// table top
	fill(134, 97, 88);
	rect(windowWidth/22, windowHeight/1.41, windowWidth/1.1, windowHeight/14);
	 
	//table side
	rect(windowWidth/22, windowHeight/1.28, windowWidth/1.1, windowHeight/40);
	
	// left pole
	rect(windowWidth/13, windowHeight/10, windowWidth/30, windowHeight/1.56);
	arc(windowWidth/10.7, windowHeight/1.351, windowWidth/30, windowHeight/40, radians(0), radians(180));
	
	// right pole
	rect(windowWidth/1.125, windowHeight/10, windowWidth/30, windowHeight/1.56);
	arc(windowWidth/1.104, windowHeight/1.351, windowWidth/30, windowHeight/40, radians(0), radians(180));
	
	// top curved line
	noFill();
	arc(windowWidth/2, windowHeight/10, windowWidth/1.37, windowHeight/10, radians(0), radians(180));
	
	// lines that go down from the top line, from left to right
	line(windowWidth/5, windowHeight/7.8, windowWidth/5, windowHeight/5.2);
	line(windowWidth/3.6, windowHeight/7.2, windowWidth/3.6, windowHeight/4.8);
	line(windowWidth/2.7, windowHeight/6.8, windowWidth/2.7, windowHeight/4.5);
	line(windowWidth/1.55, windowHeight/6.8, windowWidth/1.55, windowHeight/4.6);
	line(windowWidth/1.38, windowHeight/7.2, windowWidth/1.38, windowHeight/4.8);
	line(windowWidth/1.25, windowHeight/7.8, windowWidth/1.25, windowHeight/5.2);
	
	
	// triangle 
	color = triangleColor;
	shape(4.71, 5.35, 5.2, 4, 5, 5.2, 4.71, 4, 5.35, 4, 0, 0, "triangle");
	triangleColor = color;
	
	// square
	color = squareColor;
	shape(3.3, 3.8, 4.9, 4.1, 3.4, 4.9, 3.8, 4.7, 3.7, 4.05, 3.3, 4.2, "quad");
	squareColor = color;

	// circle
	color = circleColor;
	shape(2.5, 2.9, 4.6, 4.1, 2.7, 4.3, 50, 0, 0, 0, 0, 0, "circle");
	circleColor = color;

	// rectangle
	color = rectangleColor;
	shape(1.53, 1.6, 4.8, 3.8, 1.54, 4.8, 1.51, 4.65, 1.57, 3.8, 1.6, 3.9, "quad");
	rectangleColor = color;

	// second triangle (the one on the right)
	color = triangle2Color;
	shape(1.35, 1.42, 5.4, 4.3, 1.35, 5.4, 1.38, 4.3, 1.42, 4.7, 0, 0, "triangle");
	triangle2Color = color;

	// second circle (the one on the right)
	color = circle2Color 
	shape(1.235, 1.265, 5.45, 4.6, 1.25, 5, 50, 0, 0, 0, 0, 0, "circle");
	circle2Color = color

	

	// sign that pops up when store is open
	if (storeOpen == 1) {
		fill(134, 97, 88);
		quad(windowWidth/6.3, windowHeight/1.7, windowWidth/4.7, windowHeight/1.685, windowWidth/4.8, windowHeight/1.33, windowWidth/6.55, windowHeight/1.34);
		fill(119, 87, 79);
		triangle(windowWidth/4.7, windowHeight/1.685, windowWidth/4.25, windowHeight/1.36, windowWidth/4.79, windowHeight/1.37);

	}



	
	// continues blending even if current view is facing customer
	if (blending != "" && blenderTime != 400) {
		blenderTime += 1;
	}
	
	// brings over cup to current view, even if facing customer
	if (held != "" ) {
		cup(-100, -100, 60, 20, 90, 15, "large");
		cup(-100, -100, 75, 30, 100, 20, "small");

		// if cup is dropped on to customer (mouse released)
		if (mouseY > windowHeight/3.8 && mouseY < windowHeight/1.41 && mouseX > windowWidth/3 && mouseX < windowWidth/1.5 && customerX == 725 && mouseIsPressed == false && order == 2) {

			// determines the amount of cash the user earns
			if (juice == customerJuiceOrder) {
				cash += 3
				billsOnHand += 3
				if (held == customerCupOrder) {
					cash += 1
					billsOnHand += 1
					if (held == "large") {
						cash += 1
						billsOnHand += 1
					}
				}
				earnedCash += billsOnHand;
			} 

			// resets juice and cup variables
			juiceColorR = 0;
			juiceColorG = 0;
			juiceColorB = 0;
			customerCupOrder = "";
			customerJuiceOrder = 0;
			cupHoldX = 0;
			cupHoldY = 0;
			waitTime = 10000;
				
		}
	}



	
// if current view is facing drink station
} else {

	// background refresh
	background(120, 83, 74);

	// table 
	fill(134, 97, 88);
	rect(0, windowHeight/1.48, windowWidth, windowHeight/14);
	 
	//table side
	rect(0, windowHeight/1.35, windowWidth, windowHeight/40);
	
	// bottom table
	fill(130, 93, 80);
	rect(0, windowHeight/1.045, windowWidth, windowHeight/14);

	

	// if a fruit is dropped on to the blender, with nothing currently in it
	if (mouseX > windowWidth/32 && mouseX < windowWidth/10.5 && mouseY > windowHeight/2.1 && mouseY < windowHeight/1.4 && held != "" && held != "large" && held != "small" && mouseIsPressed == false) {
		blending = held;
	} 

	// blending system + animation
	if (blenderTime != 400) {
	if (blending != "" && blenderX != 0.1) {
		blender(blenderX);

		if (blenderX != 5) {
			blenderX += 5;
		} else {
			blenderX -= 5;
			blenderTime += 1;
		}

	}
	} else if (blending != "") {
		blender(0);
		blenderX = 1;
	}
	
	if (blending == "") {
		blender(0);
	}

	


	// orange box
	fruitBox(8, 255, 166, 32, "orange");

	// pineapple box
	fruitBox(4, 252, 217, 78, "pineapple");

	// mango box
	fruitBox(2.65, 242, 195, 5, "mango");

	// watermelon box
	fruitBox(2, 250, 67, 68, "watermelon");

	// lemon box
	fruitBox(1.6, 251, 232, 84, "lemon");
	

	// cups
	cup(50, 1.1, 60, 20, 90, 15, "large");
	cup(18, 1.08, 75, 30, 100, 20, "small");
	
	
		
}
	

	// if mouse is not being pressed, make the held variable equal nothing
	if (mouseIsPressed == false) {

		// 1.23456 is a value that can be only obtained when specifically given after cup was held, meaning this will only happen after a cup is released
		if (cupHoldX == 1.23456) {

			// sets variables to make the cup remain in the spot released
			cupHoldX = mouseX;
			cupHoldY = mouseY;
			cupHeld = held
		}
		held = ""
	}


	
	// creates an order that the customer wants after being clicked
	if (order == 1) {
		if (round(random(1)) == 0) {
			customerCupOrder = "large"
		} else {
			customerCupOrder = "small"
		}

		while (customerJuiceOrder == "") {
			if (round(random(1,5)) == 1) {
				customerJuiceOrder = "orange";
			} else if (round(random(1,6)) == 2) {
				customerJuiceOrder = "pineapple";
			} else if (round(random(1,6)) == 3) {
				customerJuiceOrder = "mango";
			} else if (round(random(1,6)) == 4) {
				customerJuiceOrder = "watermelon";
			} else if (round(random(1,6)) == 5) {
				customerJuiceOrder = "lemon";
			}
		}
		order = 2;
	}

	
	// if an order has been created, displays it on a note
	if (order == 2) {
		fill(250, 234, 174)
		rect(windowWidth/1.12, windowHeight/3, windowWidth/9.6, windowHeight/4);
		
		fill(0);
		noStroke()
		textSize(windowWidth/63.69565217391304);
		text("- " + customerCupOrder,windowWidth/1.11, windowHeight/2.65);
		text("- " + customerJuiceOrder, windowWidth/1.11, windowHeight/2.36);
		stroke(1)
	}


	
	//creates the menu on the top right 
	fill(160, 127, 119)
	rect(windowWidth/1.15, windowHeight/50, windowWidth/8, windowHeight/6.5);
	for (y = 10; y <= 30; y += 20) {
	fill(229, 204, 163)
	rect(windowWidth/1.14, windowHeight/y, windowWidth/9, windowHeight/18);
	}
	noStroke()
	textSize(windowWidth/73.25)
	fill(0)
	if (storeOpen == 0) {
		text("Day "+ (day - 1), windowWidth/1.13, windowHeight/14.5);
	} else {
		text("Day "+ day, windowWidth/1.13, windowHeight/14.5);
	}
	text(round(time) + ":00", windowWidth/1.053, windowHeight/14.5);
	textSize(windowWidth/91.5625);
	text("Today's quota: $" + quota, windowWidth/1.13, windowHeight/7.45);
	stroke(1);



	// if store is closed, show starting screen
	if (storeOpen == 0) {
		fill(114, 77, 68);
		rect(windowWidth/4.8833, windowHeight/6.8, windowWidth/1.83125, windowHeight/1.632);
	
		textSize(windowWidth/29.3);
		fill(255);
		text("Day " + day, windowWidth/2.4, 200);
		textSize(windowWidth/73.25);
		text("Cash: $" + cash, windowWidth/2.3, 230);

		textSize(windowWidth/36.625)
		text("Today's quota is $" + quota, windowWidth/2.85, 400);

		textSize(windowWidth/48.8333)
		text("Press 'O' to start the next day", windowWidth/2.93, 600);

		// determines today's quot a
		if (quota == 0) {
			quota = round(random(13, 16));
		}

		
	// if store is open, calculate time and light
	} else {
		if (time < 8) {
			time += 0.002
			light -= 0.0750
		
		} else if (time < 17) {
			time += 0.0024
		} else if (time < 21) {
			time += 0.0024
			light += 0.09
		}

		// if time has reached 19 and the last customer left, end the day
		if (time >= 19 && customerX == 3000) {
			storeOpen = 0;
			day += 1;
	
			// checks if quota was reached. if not, reset day and cash
			if (earnedCash < quota) {
				day = 1;
				cash = 0;
			} else {
				earnedCash = 0;
			}
			quota = 0;
		
		}
	}

	// creates the bills that appear when gaining money, and removes them when clicked
	if (billsOnHand > 0) {
		bills(mouseX, mouseY, billsOnHand);
		if (mouseIsPressed) {
			billsOnHand = 0;
		}
	}

}


function mouseClicked() {
		
	// if mouse is clicked near the customer, skip the customer's wait time and earn money
	if (mouseY > windowHeight/3.8 && mouseY < windowHeight/1.41 && mouseX > windowWidth/3 && mouseX < windowWidth/1.5 && customerX == 725) {
		if (order == 0) {
		order = 1;
		}
		
	}
}

function keyPressed() {
	
	// if key "r" is pressed, reset everything
	if (key == "r" || key == "R") {
		storeOpen = 0;
		day = 1;
		quota = 12;
		light = 75;
		time = 6;
		view = 0;
		cash = 0;
		earnedCash = 0;
		billsAmount = 0;
		billsOnHand = 0;
		order = 0;
		customerCupOrder = "";
		customerJuiceOrder = 0;
		customerX = 4000;
		customerY = 300;
		jumpTime = 0;
		jumpUpDown = 0;
		waitTime = 0;
		cupHoldX = 0;
		cupHoldY = 0;
		blending = "";
		blenderX = 0;
		blenderTime = 0;
		juiceColorR = 0;
		juiceColorG = 0;
		juiceColorB = 0;
		juice = "";
		color = 0;
		triangleColor = 1;
		squareColor = 1;
		circleColor = 1;
		rectangleColor = 1;
		triangle2Color = 1;
		circle2Color = 1;

		// if q is pressed, change view between 0 and 1
	} else if (key == "q" || key == "Q") {
		view = view - (view * 2 - 1);
	}
}


/*
 * draws a shape and changes its color when clicked on
 *
 * @param {number} x1 - first x coordinate for clicking area
 * @param {number} y1 - first y coordinate for clicking area
 * @param {number} x2 - second x coordinate for clicking area
 * @param {number} y2 - second y coordinate for clicking area
 * @param {number} x3 - first x coordinate for drawing the shape
 * @param {number} y3 - first y coordinate for drawing the shape
 * @param {number} x4 - second x coordinate for drawing the shape
 * @param {number} y4 - second y coordinate for drawing the shape
 * @param {number} x5 - third x coordinate for drawing the shape
 * @param {number} y5 - third y coordinate for drawing the shape
 * @param {number} x6 - fourth x coordinate for drawing the shape
 * @param {number} y6 - fourth x coordinate for drawing the shape
 * @param {string} shape - the type of shape to draw
 *
 */
function shape(x1, y1, x2, y2, x3, y3, x4, y4, x5, y5, x6, y6, shape) {

	// changes color mode to HSB to make color changing easier
	colorMode(HSB);

	// checks if mouse is clicked on shape, if so, rotate its color
	if (mouseIsPressed && mouseX < windowWidth/x1 && mouseX > windowWidth/y1 && mouseY > windowHeight/x2 && mouseY < windowHeight/y2 && shapeColorChangeCount == 0) {
		if (color == 0) {
			color = 120;
		} else if (color == 120) {
			color = 240;
		} else if (color == 240) {
			color = 0;
		} else if (color == 1) {
			color = 0;
		}
		shapeColorChangeCount = 1;
	}
	
	if (color != 1) {
		fill(color, 255, 255);
	} else {
		fill(0, 0, 255);
	}

	// draws the shape based on the "type" parameter
	if (shape == "triangle") {
		triangle(windowWidth/x3, windowHeight/y3, windowWidth/x4, windowHeight/y4, windowWidth/x5, windowHeight/y5);
	} else if (shape == "quad") {
		quad(windowWidth/x3, windowHeight/y3, windowWidth/x4, windowHeight/y4, windowWidth/x5, windowHeight/y5, windowWidth/ x6, windowHeight/y6);
	} else {
		circle(windowWidth/x3, windowHeight/y3, windowWidth/x4);
	}

	// changes color mode back to RGB
	colorMode(RGB);
	
	// increases the delay between shape color changes
	if (shapeTimeKeep >= 10) {
		shapeTimeKeep = 0;
		shapeColorChangeCount = 0;
	} else if (shapeColorChangeCount == 1) {
		shapeTimeKeep = shapeTimeKeep + 0.2;
	}
}



/*
 * draws a box 
 *
 * @param {number} x - x coordinate for the box
 * @param {number} colorR - R value to color the box
 * @param {number} colorG - G value to color the box
 * @param {number} colorB - B value to color the box
 * @param {string} type - the type of fruit the box is used for 
 *
 */
function fruitBox(x, colorR, colorG, colorB, type) {

	// colors and creates a box based on parameters
	fill(colorR, colorG, colorB)
	square(windowWidth/x, windowHeight/1.25, windowWidth/10);
	
	// draws the fruit of the same type as the "type" parameter on the box
	fruit(windowWidth/x + windowWidth/21, windowHeight/1.12, type);
	
	// makes a fruit follow the mouse when pressed on a box
	if (mouseX > windowWidth/x && mouseX < windowWidth/x + windowWidth/10 && mouseY > windowHeight/1.25 && mouseY < windowHeight/1.25 + windowWidth/10 && held == "") {
	held = type;
	}
	if (mouseIsPressed) {
		fruit(mouseX, mouseY, held)
	}

	
	// determines the coloring of juice when a cup is dropped on to completed blender (it is done here because the R,G,B of the fruit is already given here as parameters)
	if (mouseX > windowWidth/32 && mouseX < windowWidth/10.5 && mouseY > windowHeight/2.1 && mouseY < windowHeight/1.4 && held != "" && mouseIsPressed == false && blending == type && blenderX == 1) {
		if (held == "large" || held == "small") {
			juice = type
			juiceColorR = colorR - 223;
			juiceColorG = colorG - 248;
			juiceColorB = colorB - 250;
			blenderX = 0;
			blending = "";
			blenderTime = 0;
		}
	}
	

}


/*
 * draws one of 5 fruits
 *
 * @param {number} x - x coordinate of the fruit
 * @param {number} y - y coordinate of the fruit
 * @param {string} type - the type of the fruit to draw 
 */
function fruit(x, y, type) {
	
	// draws different fruits depending on the coordinate parameters and its type
	if (type == "orange")  {
		fill(251, 162, 28);
		ellipse(x, y, windowWidth/35);
		
	} else if (type == "pineapple") {
		fill(252, 217, 78);
		ellipse(x, y, windowWidth/40, windowHeight/17);

		// horizontal stripes
		line(x - windowWidth/110, y - windowHeight/50, x + windowWidth/110, y - windowHeight/50);
		line(x - windowWidth/90, y - windowHeight/100, x +windowWidth/90, y - windowHeight/100);
		line(x - windowWidth/80, y, x + windowWidth/80, y);
		line(x - windowWidth/90, y + windowHeight/100, x +windowWidth/90, y + windowHeight/100);
		line(x - windowWidth/110, y + windowHeight/50, x + windowWidth/110, y + windowHeight/50);

		// vertical stripes
		line(x - windowWidth/140, y - windowHeight/45, x - windowWidth/140, y + windowHeight/45);
		line(x, y - windowHeight/35, x, y + windowHeight/35);
		line(x + windowWidth/140, y - windowHeight/45, x + windowWidth/140, y + windowHeight/45);

		// the crown of the pineapple
		fill(75, 149, 91);
		rect(x - windowWidth/100, y - windowHeight/20, windowWidth/50, windowHeight/100);
		triangle(x - windowWidth/100, y - windowHeight/40, x + windowWidth/100, y - windowHeight/40, x, y - windowHeight/16);
		triangle(x - windowWidth/110, y - windowHeight/50, x - windowWidth/70, y - windowHeight/20, x, y - windowHeight/35);
		triangle(x, y - windowHeight/35, x + windowWidth/110, y - windowHeight/50, x + windowWidth/70, y - windowHeight/20);

		arc(x, y - windowHeight/38, windowWidth/70, windowHeight/70, radians(10), radians(170));

		
		
	} else if (type == "mango") {
		fill(243, 194, 50);
		ellipse(x, y, windowWidth/20, windowHeight/20);
		
	} else if (type == "watermelon") {

		// red part
		fill(250, 67, 68);
		triangle(x - windowWidth/100, y - windowHeight/90, x + windowWidth/100, y - windowHeight/90, x, y + windowHeight/50);

		// dots
		fill(0);
		circle(x - windowWidth/300, y - windowHeight/250, 2);
		circle(x + windowWidth/600, y + windowHeight/300, 2);
		circle(x + windowWidth/300, y - windowHeight/230, 2);

		// watermelon skin
		fill(75, 149, 91);
		rect(x - windowWidth/100, y - windowHeight/50, windowWidth/50, windowHeight/120);

		arc(x, y - windowHeight/52, windowWidth/50, windowWidth/200, radians(180), radians(360));
		
	} else if (type == "lemon") {
		fill(251, 232, 84);
		ellipse(x, y, windowWidth/35, windowHeight/30);
	}
}


/*
 * draws a cup
 *
 * @param {number} x - x coordinate of the cup
 * @param {number} y - y coordinate of the cup
 * @param {number} x1 - used to size the cup, x coordinate of the bottom points based off x coordinate
 * @param {number} y1 - used to size the cup, y coordinate of the bottom points based off y coordinate
 * @param {number} x2 - used to size the cup, x coordinate of the top points based off x coordinate
 * @param {number} y2 - used to size the cup, y coordinate of the top points based off y coordinate
 * @param {string} type - the type of the cup to draw
 *
 */
function cup(x, y, x1, y1, x2, y2, type) {

	// draws cup based on parameters
	stroke(1);
	fill(223, 248, 250);
	quad(windowWidth/x - windowWidth/x1, windowHeight/y - windowHeight/y1, windowWidth/x + windowWidth/x1, windowHeight/y - windowHeight/y1, windowWidth/x + windowWidth/x2, windowHeight/y + windowHeight/y2, windowWidth/x - windowWidth/x2, windowHeight/y + windowHeight/y2);
	
	// if mouse is clicked on the drawn cup, "pick it up" by setting its type in the held variable
	if (mouseX > windowWidth/x - windowWidth/x1 && mouseX < windowWidth/x + windowWidth/x1 && mouseY > windowHeight/y - windowHeight/y1 && mouseY < windowHeight/y + windowHeight/y1 && held == "" && mouseIsPressed) {
		held = type
		cupHoldX = 1.23456;
	}

	
	// if mouse is clicked on a cup that is drawn after the user has moved it, "pick it up" by setting its type in the held variable
	if (mouseIsPressed & cupHeld == type && mouseX > cupHoldX - windowWidth/x1 && mouseX < cupHoldX + windowWidth/x1 && mouseY > cupHoldY - windowHeight/y1 && mouseY < cupHoldY + windowHeight/y2) {
		held = cupHeld;
		cupHoldX = 1.23456;
		
	}

	// if a cup is being picked up, draw it on mouse
	if (mouseIsPressed && held == type) {
		quad(mouseX - windowWidth/x1, mouseY - windowHeight/y1, mouseX + windowWidth/x1, mouseY - windowHeight/y1, mouseX + windowWidth/x2, mouseY + windowHeight/y2, mouseX - windowWidth/x2, mouseY + windowHeight/y2);
	
		fill(223 + juiceColorR, 248 + juiceColorG, 250 + juiceColorB);
		noStroke();
		quad(mouseX - windowWidth/(x1 + 8), mouseY - windowHeight/(y1 + 15), mouseX + windowWidth/(x1 + 8), mouseY - windowHeight/(y1 + 15), mouseX + windowWidth/(x2 + 5), mouseY + windowHeight/(y2 + 0.2), mouseX - windowWidth/(x2 + 5), mouseY + windowHeight/(y2 + 0.2));
		stroke(1);
	}
	
	// if a cup has been moved and dropped, draw a cup on that position
	if (cupHoldX != 0 && cupHeld == type && cupHoldX != 1.23456) {
		quad(cupHoldX - windowWidth/x1, cupHoldY - windowHeight/y1, cupHoldX + windowWidth/x1, cupHoldY - windowHeight/y1, cupHoldX + windowWidth/x2, cupHoldY + windowHeight/y2, cupHoldX - windowWidth/x2, cupHoldY + windowHeight/y2);
		
		fill(223 + juiceColorR, 248 + juiceColorG, 250 + juiceColorB);
		noStroke();
		quad(cupHoldX - windowWidth/(x1 + 8), cupHoldY - windowHeight/(y1 + 15), cupHoldX + windowWidth/(x1 + 8), cupHoldY - windowHeight/(y1 + 15), cupHoldX + windowWidth/(x2 + 5), cupHoldY + windowHeight/(y2 + 0.2), cupHoldX - windowWidth/(x2 + 5), cupHoldY + windowHeight/(y2 + 0.2));
		stroke(1);
	}

}

/*
 * draws the blender
 *
 * @param {number} x - x coordinate of the blender
 * 
 */
function blender(x) {

	// draws blender based on coordinates given
	fill(251, 103, 103);
	quad(windowWidth/30 + x, windowHeight/1.4, windowWidth/11 + x, windowHeight/1.4, windowWidth/12 + x, windowHeight/1.6, windowWidth/25 + x, windowHeight/1.6);
	quad(windowWidth/32 + x, windowHeight/2, windowWidth/10.5 + x, windowHeight/2, windowWidth/11 + x, windowHeight/2.1, windowWidth/29 + x, windowHeight/2.1);

	fill(223, 248, 250);
	quad(windowWidth/25 + x, windowHeight/1.6, windowWidth/12 + x, windowHeight/1.6, windowWidth/11 + x, windowHeight/2, windowWidth/29 + x, windowHeight/2);
}



/*
 * creates bills (money)
 *
 * @param {number} x - x coordinate of the bill
 * @param {number} y - y coordinate of the bill
 * @param {number} amount - number of bills to create and stack
 *
 */
function bills(x, y, amount) {

	// coloring
	fill(91, 195, 77);
	textSize(50);

	// creates a stack of bills based on the amount parameter
	billsAmount = 0;
	while (amount != billsAmount) {
		rect(x - windowWidth/80 - windowWidth/200 * billsAmount, y - windowHeight/25, windowWidth/40, windowHeight/12);
		text("$", x - windowWidth/110 - windowWidth/200 * billsAmount, y + windowHeight/50);
		billsAmount += 1;
	}

}