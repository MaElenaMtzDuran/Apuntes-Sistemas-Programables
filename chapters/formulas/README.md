# Prueba de fórmulas (KaTeX)

Esta página comprueba que las fórmulas escritas en GitBook entre dos signos de dólar dobles (bloque **Math & TeX**) también se muestran en el libro publicado con HonKit. Se puede borrar o convertir en guía cuando ya no haga falta.

## Fórmulas en línea

Cuando la fórmula va dentro de un párrafo se muestra junto al texto. El voltaje eficaz de una señal senoidal es $$V_{rms} = \frac{V_{p}}{\sqrt{2}}$$, y la resolución de un ADC de $$n$$ bits es $$\Delta V = \frac{V_{ref}}{2^{n}}$$.

## Fórmulas en bloque

Cuando la fórmula va sola en su propio párrafo, con una línea vacía antes y después, se muestra centrada.

Divisor de voltaje para leer un termistor NTC o una LDR:

$$
V_{out} = V_{in} \cdot \frac{R_{2}}{R_{1} + R_{2}}
$$

Distancia medida con el sensor ultrasónico HC-SR04:

$$
d = \frac{v_{sonido} \cdot t_{eco}}{2}
$$

Conversión de la lectura del ADC de 10 bits del ATmega328P a voltaje:

$$
V = \frac{ADC \cdot V_{ref}}{1023}
$$

Ecuación de Steinhart-Hart para un termistor NTC:

$$
\frac{1}{T} = A + B \ln(R) + C \left( \ln R \right)^{3}
$$

Raíz cuadrada y raíz n-ésima:

$$
x_{1,2} = \frac{-b \pm \sqrt{b^{2} - 4ac}}{2a} \qquad \sqrt[3]{x_{0}^{2} + y_{0}^{2}}
$$

Letras griegas y texto dentro de la fórmula:

$$
R_{T} = R_{0} \left[ 1 + \alpha \left( T - T_{0} \right) \right], \quad \alpha \approx 0.00385 \ \Omega/\Omega/^{\circ}\text{C}
$$

## Referencia rápida

| Elemento | Se escribe | Resultado |
| --- | --- | --- |
| Subíndice | `V_{out}` | $$V_{out}$$ |
| Superíndice | `x^{2}` | $$x^{2}$$ |
| Raíz cuadrada | `\sqrt{x}` | $$\sqrt{x}$$ |
| Raíz n-ésima | `\sqrt[3]{x}` | $$\sqrt[3]{x}$$ |
| Fracción | `\frac{a}{b}` | $$\frac{a}{b}$$ |
| Letras griegas | `\alpha`, `\Omega` | $$\alpha$$, $$\Omega$$ |
| Multiplicación | `a \cdot b` | $$a \cdot b$$ |
