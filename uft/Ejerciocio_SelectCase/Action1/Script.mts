Dim n, color
n = 1

Select Case n
    Case 1
        MsgBox "El valor es 1"

    Case 2
        MsgBox "El valor es 2"

    Case 3
        MsgBox "El valor es 3"

    Case Else
        MsgBox "El valor no es 1, 2 ni 3"
End Select

color = "amarillo"
Select Case color
    Case "verde"
        MsgBox "El color es verde"

    Case "amarilo"
        MsgBox "El color es amarillo"

    Case "azul"
        MsgBox "El color es azul"

    Case Else
        MsgBox "El color no es azul, verde o amarillo"
End Select
