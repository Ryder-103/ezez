input.onButtonPressed(Button.A, function () {
    basic.showNumber(51201)
    basic.pause(1000)
    basic.showIcon(IconNames.Happy)
})
input.onGesture(Gesture.Shake, function () {
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    basic.showLeds(`
        # . . . #
        # . . . #
        # # # # #
        # . . . #
        # . . . #
        `)
    basic.showLeds(`
        # # # # #
        . . # . .
        . . # . .
        . . # . .
        # # # # #
        `)
})
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        # # # # #
        # . . . .
        # # # # #
        # . . . .
        # # # # #
        `)
    basic.showLeds(`
        # # # # #
        . . . # .
        . . # . .
        . # . . .
        # # # # #
        `)
})
basic.forever(function () {
    music.play(music.stringPlayable("C E C F C A G D ", 120), music.PlaybackMode.UntilDone)
    music.play(music.stringPlayable("D E F D F C G D ", 120), music.PlaybackMode.UntilDone)
})
