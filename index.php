<?php ?>
<html>
<head>
    <link rel="stylesheet" href="index.css">
</head>
<body style="margin: 0; background-color: bisque;">
    <canvas style="border: 5px solid black; border-radius: 10px; left: 25%; top: 5%; position: absolute;"></canvas>
    <input type='button' onclick="changeColor('blue')" value='Blue'>
    <input type='button' onclick="changeColor('red')" value='Red'>
    <input type='button' onclick="changeColor('green')" value='Green'>
    <br>
    <input type='button' onclick="clearCircles()" value='Clear'>
    <input type='button' onclick="changeColor('white')" value='Eraser'>
    <br>
    <input type="text" id="brushSize" placeholder="Brush size">
    <input type="button" onclick="setBrushSize()" value="Set">
</body>
<script src="index.js"></script>
</html>
