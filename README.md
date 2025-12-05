

## Rocker
// Use the rockerX() method to get the value of the rocker X-axis
JoyBit.rockerX()

// Use the rockerY() method to get the value of the Y-axis of the joystick
JoyBit.rockerY()

## Buzzer

Use the myPlayTone() method to let the handle emit a tone. The tones include: do, re, mi, fa, sol, la, si, and the beat includes: 1/8, 1/4, 1/2, 1, 2, 4

// Play tone do beat for full shot
JoyBit.myPlayTone(ToneHzTable.do, BeatList.whole_beat)

## Button

Use the btnPressed() method to get the button pressed and raised.

//The button on the left side of the middle of the handle is pressed
JoyBit.btnPressed(btnList.cleft, eventList.pressed)

//The button on the right side of the middle of the handle is raised
JoyBit.btnPressed(btnList.cright, eventList.released)

## Support

* for PXT/microbit

## License

MIT



## 摇杆
// 使用rockerX()方法获取摇杆X轴的值
JoyBit.rockerX()

// 使用rockerY()方法获取摇杆Y轴的值
JoyBit.rockerY()

## 蜂鸣器

使用myPlayTone()方法，让手柄发出音调，音调包括：do、re、mi、fa、sol、la、si，节拍包括：1/8、1/4、1/2、1、2、4

// 播放音调do节拍为整拍
JoyBit.myPlayTone(ToneHzTable.do, BeatList.whole_beat)

## 按钮

使用btnPressed()方法获取按钮的按下、抬起状态

//手柄中间左边的按钮被按下
JoyBit.btnPressed(btnList.cleft, eventList.pressed)

//手柄中间右边的按钮抬起
JoyBit.btnPressed(btnList.cright, eventList.released)

## 支持

* for PXT/microbit

## License

MIT
