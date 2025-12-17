
enum btnList{
    //% block="A"
    cleft = 5,
    //% block="B"
    cright = 11,
    //% block="C"
    rup = 15,
    //% block="D"
    rdown = 16,
    //% block="E"
    rleft = 13,
    //% block="F"
    rright = 14
}


enum eventList {
    //% block="PRESSED"
    pressed = 0,
    //% block="RELEASED"
    released = 1
}

//% weight=99 icon="\uf256" color=#1B80C4
namespace JoyBit {
    /**
     * 摇杆横轴
     */
    //% blockId="joy_x" block="Joystick X value"
    //% weight=100
    export function rockerX(): number {

        return pins.analogReadPin(AnalogPin.P2);

    }

    /**
     * 摇杆纵轴
     */
    //% blockId="joy_y" block="Joystick Y value"
    //% weight=99
    export function rockerY(): number {
        
        return pins.analogReadPin(AnalogPin.P1);
        
    }


    //% weight=79
    //% blockId="joy_btn_pressed" block="Button %btn|  %btnEvent"
    export function btnPressed(btn:btnList, btnEvent:eventList): boolean {

        if(btn == btnList.cleft){
            return pins.digitalReadPin(DigitalPin.P5) == btnEvent;
        }else if(btn == btnList.cright){
            return pins.digitalReadPin(DigitalPin.P11) == btnEvent;
        }else if(btn == btnList.rup){
             pins.setPull(DigitalPin.P15, PinPullMode.PullUp)
            return pins.digitalReadPin(DigitalPin.P15) == btnEvent;
        }else if(btn == btnList.rdown){
             pins.setPull(DigitalPin.P16, PinPullMode.PullUp)
            return pins.digitalReadPin(DigitalPin.P16) == btnEvent;
        }else if(btn == btnList.rleft){
             pins.setPull(DigitalPin.P13, PinPullMode.PullUp)
            return pins.digitalReadPin(DigitalPin.P13) == btnEvent;
        }else{
             pins.setPull(DigitalPin.P14, PinPullMode.PullUp)
            return pins.digitalReadPin(DigitalPin.P14) == btnEvent;
        }
        
    }

}


