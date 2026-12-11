// Ilustraciones vectoriales por mes (1 a 9) inspiradas en la guía visual de evolución embrionaria y fetal.
// Pared uterina coral (#F4747C), triple capa amniótica índigo (#556394 -> #424E7D -> #313B66),
// placenta derecha (#FF9D9D) y evolución anatómica diferenciada de Mes 1 a Mes 9.

const UTERUS_SHELL_BASE = `
  <!-- Pared muscular uterina coral -->
  <path d="M98 14 C138 12 170 40 176 76 C181 102 184 128 173 152 C160 180 132 194 98 192 C60 190 32 162 24 124 C16 82 32 34 68 20 C78 16 88 14 98 14 Z" fill="#F4747C"/>
  <!-- Tres capas concéntricas de saco amniótico -->
  <path d="M98 23 C132 21 160 46 165 80 C169 104 170 126 160 148 C148 172 124 184 96 182 C64 180 40 155 33 120 C27 84 42 42 74 28 C82 25 90 23 98 23 Z" fill="#556394"/>
  <path d="M96 32 C126 31 148 53 152 84 C155 106 154 126 145 145 C135 164 115 173 92 171 C66 169 47 148 42 118 C37 86 50 49 77 36 C83 34 90 32 96 32 Z" fill="#424E7D"/>
  <path d="M94 42 C119 41 137 60 140 87 C142 106 141 124 133 140 C124 155 107 162 89 160 C68 158 54 140 50 115 C46 89 57 58 79 46 C84 44 89 42 94 42 Z" fill="#313B66"/>
  <!-- Lóbulo placentario derecho -->
  <path d="M161 72 C175 82 178 118 164 142 C156 138 146 128 145 109 C144 91 153 77 161 72 Z" fill="#FF9D9D"/>
  <path d="M161 78 C170 88 172 114 162 134 C155 130 149 121 149 108 C149 95 155 83 161 78 Z" fill="#FFB2AD"/>
`;

const MONTH_FETUS_INNER = {
  // MES 1: Embrión diminuto en C con cola embrionaria, ojo puntual y cordón largo hacia la placenta
  1: `
    ${UTERUS_SHELL_BASE}
    <!-- Cordón umbilical -->
    <path d="M104 112 C117 119 131 117 149 109" fill="none" stroke="#F48A84" stroke-width="4" stroke-linecap="round"/>
    <!-- Embrión curvo en C -->
    <path d="M84 89 C76 74 91 61 106 67 C118 72 119 86 111 94 C106 98 102 98 103 105 C104 114 108 122 100 127 C91 132 80 123 80 110 C80 100 86 96 84 89 Z" fill="#FFB7A3"/>
    <path d="M89 104 C85 112 89 121 97 123 C93 119 91 111 93 104 Z" fill="#F29486"/>
    <!-- Ojo y brote diminuto -->
    <circle cx="105" cy="77" r="2.2" fill="#392829"/>
    <circle cx="102" cy="100" r="3.2" fill="#FFA492"/>
  `,

  // MES 2: Embrión/feto temprano erguido con cabeza grande, bracito plegado y piernitas en brote
  2: `
    ${UTERUS_SHELL_BASE}
    <!-- Cordón umbilical -->
    <path d="M108 118 C122 121 135 117 149 109" fill="none" stroke="#F48A84" stroke-width="4.2" stroke-linecap="round"/>
    <!-- Cuerpo curvo -->
    <path d="M77 92 C72 108 79 127 94 134 C104 139 113 133 111 122 C110 112 108 100 104 90 Z" fill="#FFB7A3"/>
    <!-- Cabeza grande -->
    <path d="M76 66 C73 48 89 40 105 46 C118 52 121 69 113 82 C107 91 93 93 83 86 C78 81 77 74 76 66 Z" fill="#FFB7A3"/>
    <!-- Ojo cerrado y bracito/piernitas -->
    <path d="M106 66 Q110 68 113 66" fill="none" stroke="#3B292A" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="109" cy="74" r="3.5" fill="#F5968A" opacity="0.65"/>
    <path d="M98 96 C106 98 113 105 111 112 C108 116 101 113 96 108 Z" fill="#FFA492"/>
    <path d="M96 130 C105 132 117 137 119 143 C115 147 104 143 96 138 Z" fill="#FFB7A3"/>
    <path d="M90 132 C94 141 103 149 109 148 C110 143 103 136 96 131 Z" fill="#FFA492"/>
  `,

  // MES 3: Feto estilizado mirando a la derecha con perfil facial, bracitos al pecho y piernas extendidas
  3: `
    ${UTERUS_SHELL_BASE}
    <!-- Cordón umbilical -->
    <path d="M111 116 C125 119 138 115 149 109" fill="none" stroke="#F48A84" stroke-width="4.2" stroke-linecap="round"/>
    <!-- Pierna posterior -->
    <path d="M97 125 C106 134 117 142 125 145 C128 141 121 132 110 123 Z" fill="#FFA492"/>
    <!-- Torso -->
    <path d="M77 86 C72 104 79 125 94 132 C106 137 115 129 114 116 C113 104 109 92 104 84 Z" fill="#FFB7A3"/>
    <!-- Pierna delantera flexionada -->
    <path d="M93 127 C103 137 113 149 122 151 C126 147 119 137 107 126 Z" fill="#FFB7A3"/>
    <!-- Cabeza perfil derecho -->
    <path d="M75 61 C74 44 90 36 105 42 C117 48 121 63 118 75 C115 84 103 88 90 85 C81 82 76 72 75 61 Z" fill="#FFB7A3"/>
    <!-- Ojo, mejilla, oreja y bracitos -->
    <path d="M107 62 Q111 64 114 62" fill="none" stroke="#3B292A" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="108" cy="70" r="3.8" fill="#F5968A" opacity="0.65"/>
    <path d="M90 66 C87 68 88 73 91 74" fill="none" stroke="#E8897C" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M96 92 C106 94 118 100 120 107 C115 111 104 106 95 101 Z" fill="#FFA492"/>
  `,

  // MES 4 (SEMANA 13+3 HOY): Feto bien formado mirando a la derecha, perfil dulce, manitas juntas y rodillas recogidas
  4: `
    ${UTERUS_SHELL_BASE}
    <!-- Cordón umbilical -->
    <path d="M112 114 C126 118 139 115 149 109" fill="none" stroke="#F48A84" stroke-width="4.4" stroke-linecap="round"/>
    <!-- Piernita posterior -->
    <path d="M96 124 C108 128 118 137 113 148 C108 153 98 148 93 139 Z" fill="#F59A89"/>
    <!-- Torso -->
    <path d="M74 86 C68 105 74 127 89 135 C103 141 114 131 113 116 C112 103 108 90 102 83 Z" fill="#FFB7A3"/>
    <!-- Pierna delantera flexionada con piecito -->
    <path d="M88 125 C103 127 116 134 114 146 C112 154 102 155 96 149 C99 144 102 139 92 135 Z" fill="#FFB7A3"/>
    <!-- Cabeza y perfil facial definido -->
    <path d="M72 60 C71 42 88 33 104 40 C116 46 121 58 119 67 C122 69 122 72 119 74 C118 79 114 84 104 86 C92 88 76 80 72 60 Z" fill="#FFB7A3"/>
    <!-- Cejas, ojo cerrado, mejilla, oreja -->
    <path d="M106 54 Q110 52 114 54" fill="none" stroke="#9B665D" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M107 60 Q111 62 115 60" fill="none" stroke="#3B292A" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="109" cy="68" r="4.2" fill="#F48E83" opacity="0.7"/>
    <path d="M89 63 C85 65 86 71 90 72" fill="none" stroke="#E8897C" stroke-width="1.6" stroke-linecap="round"/>
    <!-- Manos dobladas hacia el pecho/mentón -->
    <path d="M90 91 C99 95 113 94 117 87 C120 92 115 101 104 103 C96 104 90 99 88 95 Z" fill="#FFA692"/>
  `,

  // MES 5: Bebé en vista 3/4 frontal dulce, manitas en el pecho y piernitas cruzadas
  5: `
    ${UTERUS_SHELL_BASE}
    <!-- Cordón umbilical -->
    <path d="M105 115 C121 120 137 117 149 109" fill="none" stroke="#F48A84" stroke-width="4.5" stroke-linecap="round"/>
    <!-- Piernas cruzadas -->
    <path d="M76 123 C73 140 85 154 102 152 C111 151 116 144 112 138 C104 139 94 135 88 125 Z" fill="#F59A89"/>
    <path d="M108 122 C116 135 112 150 96 153 C86 154 80 148 84 141 C93 141 100 135 102 125 Z" fill="#FFB7A3"/>
    <!-- Torso 3/4 -->
    <path d="M74 84 C68 102 72 126 89 132 C106 136 116 122 114 102 C113 90 107 82 99 81 Z" fill="#FFB7A3"/>
    <!-- Cabeza redonda 3/4 -->
    <circle cx="94" cy="60" r="24" fill="#FFB7A3"/>
    <!-- Orejitas -->
    <circle cx="71" cy="62" r="4.5" fill="#F59A89"/>
    <circle cx="116" cy="63" r="4" fill="#F59A89"/>
    <!-- Cejas, ojos felices cerrados, naricita, sonrisa y chapas -->
    <path d="M83 54 Q87 51 91 54 M101 54 Q105 51 109 54" fill="none" stroke="#8C5951" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M83 61 Q87 64 91 61 M101 61 Q105 64 109 61" fill="none" stroke="#3B292A" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M95 64 Q97 66 95 67" fill="none" stroke="#DE7E73" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M91 71 Q96 74 101 71" fill="none" stroke="#C96B62" stroke-width="1.4" stroke-linecap="round"/>
    <circle cx="82" cy="67" r="4" fill="#F48E83" opacity="0.65"/>
    <circle cx="109" cy="67" r="4" fill="#F48E83" opacity="0.65"/>
    <!-- Manos sobre el pecho -->
    <path d="M77 91 C82 99 90 105 97 101 C99 97 92 92 85 88 Z" fill="#FFA492"/>
    <path d="M111 91 C107 99 100 105 93 102 C91 98 98 92 104 88 Z" fill="#FFB7A3"/>
  `,

  // MES 6: Bebé acurrucado de perfil derecho llenando mayor parte del saco, rodillas altas
  6: `
    ${UTERUS_SHELL_BASE}
    <!-- Cordón umbilical -->
    <path d="M112 117 C126 120 139 116 149 109" fill="none" stroke="#F48A84" stroke-width="4.6" stroke-linecap="round"/>
    <!-- Pierna trasera y delantera recogidas hacia el abdomen -->
    <path d="M90 124 C104 121 120 127 119 141 C118 151 106 156 97 150 C103 144 106 136 93 132 Z" fill="#F59A89"/>
    <path d="M84 123 C101 119 116 125 117 140 C117 151 105 157 94 152 C88 148 92 141 99 138 C102 135 94 132 85 132 Z" fill="#FFB7A3"/>
    <!-- Torso robusto -->
    <path d="M68 83 C59 104 65 131 85 137 C101 141 114 127 113 108 C112 94 105 82 95 79 Z" fill="#FFB7A3"/>
    <!-- Cabeza inclinada al frente -->
    <path d="M68 57 C67 38 86 29 104 36 C117 42 122 57 119 70 C116 79 106 84 93 83 C79 82 70 71 68 57 Z" fill="#FFB7A3"/>
    <path d="M107 52 Q111 50 115 52" fill="none" stroke="#8C5951" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M107 58 Q112 61 116 58" fill="none" stroke="#3B292A" stroke-width="1.9" stroke-linecap="round"/>
    <circle cx="109" cy="66" r="4.5" fill="#F48E83" opacity="0.72"/>
    <path d="M87 60 C83 62 84 69 88 70" fill="none" stroke="#E8897C" stroke-width="1.6" stroke-linecap="round"/>
    <!-- Brazo doblado cerca del rostro -->
    <path d="M86 89 C97 94 111 90 115 80 C119 86 115 98 103 102 C93 104 85 98 83 92 Z" fill="#FFA492"/>
  `,

  // MES 7: Bebé regordete 3/4 sonriente llenando el saco amniótico (como 7 MONTH en la guía)
  7: `
    ${UTERUS_SHELL_BASE}
    <!-- Cordón umbilical -->
    <path d="M106 118 C122 121 138 117 149 109" fill="none" stroke="#F48A84" stroke-width="4.8" stroke-linecap="round"/>
    <!-- Piernitas regordetas cruzadas -->
    <path d="M71 120 C67 140 82 156 102 154 C113 153 119 145 114 137 C104 139 91 135 84 123 Z" fill="#F59A89"/>
    <path d="M109 119 C119 134 114 152 95 155 C84 156 77 149 82 141 C92 142 101 134 103 123 Z" fill="#FFB7A3"/>
    <!-- Torso -->
    <path d="M68 82 C61 104 66 129 87 135 C108 140 120 124 118 101 C116 88 109 80 99 78 Z" fill="#FFB7A3"/>
    <!-- Cabeza grande -->
    <circle cx="93" cy="56" r="26" fill="#FFB7A3"/>
    <circle cx="68" cy="58" r="5" fill="#F59A89"/>
    <circle cx="118" cy="59" r="4.5" fill="#F59A89"/>
    <!-- Expresión apacible -->
    <path d="M82 50 Q86 47 90 50 M101 50 Q105 47 109 50" fill="none" stroke="#8C5951" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M82 57 Q86 60 90 57 M101 57 Q105 60 109 57" fill="none" stroke="#3B292A" stroke-width="1.9" stroke-linecap="round"/>
    <path d="M95 61 Q97 63 95 64" fill="none" stroke="#DE7E73" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M90 68 Q95 72 101 68" fill="none" stroke="#C96B62" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="80" cy="64" r="4.5" fill="#F48E83" opacity="0.68"/>
    <circle cx="110" cy="64" r="4.5" fill="#F48E83" opacity="0.68"/>
    <!-- Brazos doblados sobre el abdomen -->
    <path d="M71 89 C77 100 88 106 97 101 C98 96 90 90 81 86 Z" fill="#FFA492"/>
    <path d="M115 89 C110 100 101 106 93 102 C92 97 100 90 108 86 Z" fill="#FFB7A3"/>
  `,

  // MES 8: Bebé grande de perfil acurrucado ocupando casi toda la cavidad, mano junto al rostro
  8: `
    ${UTERUS_SHELL_BASE}
    <!-- Cordón umbilical -->
    <path d="M110 116 C125 121 139 116 149 109" fill="none" stroke="#F48A84" stroke-width="5" stroke-linecap="round"/>
    <!-- Piernas muy flexionadas -->
    <path d="M86 121 C104 114 123 121 124 138 C124 150 110 158 96 154 C99 146 105 137 90 132 Z" fill="#F59A89"/>
    <path d="M78 122 C99 114 120 120 122 138 C123 151 108 159 93 154 C85 150 90 142 98 139 C104 136 96 130 82 132 Z" fill="#FFB7A3"/>
    <!-- Torso grande -->
    <path d="M62 80 C52 104 59 135 83 141 C103 145 117 130 116 106 C115 90 106 78 94 75 Z" fill="#FFB7A3"/>
    <!-- Cabeza grande de perfil -->
    <path d="M62 55 C61 34 83 24 103 32 C117 38 123 53 120 67 C118 77 108 83 92 82 C75 81 64 69 62 55 Z" fill="#FFB7A3"/>
    <!-- Cabello sutil, ceja, ojo, mejilla y oreja -->
    <path d="M67 42 Q80 30 98 33" fill="none" stroke="#5D3D38" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M107 49 Q111 47 115 49" fill="none" stroke="#8C5951" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M108 55 Q112 58 116 55" fill="none" stroke="#3B292A" stroke-width="2" stroke-linecap="round"/>
    <circle cx="109" cy="64" r="4.8" fill="#F48E83" opacity="0.74"/>
    <path d="M84 57 C79 59 80 68 85 69" fill="none" stroke="#E8897C" stroke-width="1.7" stroke-linecap="round"/>
    <!-- Brazo y manita junto al mentón -->
    <path d="M81 88 C94 94 109 89 114 77 C119 84 114 99 100 103 C89 105 80 99 77 92 Z" fill="#FFA492"/>
  `,

  // MES 9 (vista miniatura para el Atlas 3x3; la vista principal usa month-9-fetus.svg recortado limpio)
  9: `
    ${UTERUS_SHELL_BASE}
    <!-- Cordón umbilical subiendo desde el abdomen hacia la placenta -->
    <path d="M104 94 C122 86 138 93 149 108" fill="none" stroke="#F48A84" stroke-width="4.8" stroke-linecap="round"/>
    <!-- Piernas flexionadas arriba (posición cefálica cabeza abajo) -->
    <path d="M72 68 C67 51 79 40 96 42 C106 43 113 50 110 57 C102 56 93 58 86 67 Z" fill="#F59A89"/>
    <path d="M106 69 C114 55 110 41 93 40 C83 40 76 46 80 54 C90 54 98 59 101 68 Z" fill="#FFB7A3"/>
    <!-- Torso invertido -->
    <path d="M66 108 C59 86 65 65 86 60 C107 56 118 71 116 94 C115 106 107 114 97 115 Z" fill="#FFB7A3"/>
    <!-- Cabeza abajo con cabellito oscuro -->
    <circle cx="92" cy="133" r="25" fill="#FFB7A3"/>
    <path d="M73 146 Q92 162 111 146 Q102 158 92 158 Q81 158 73 146 Z" fill="#4A2E2B"/>
    <!-- Ojitos invertidos y chapitas -->
    <path d="M82 132 Q86 129 90 132 M99 132 Q103 129 107 132" fill="none" stroke="#3B292A" stroke-width="1.9" stroke-linecap="round"/>
    <circle cx="80" cy="126" r="4" fill="#F48E83" opacity="0.7"/>
    <circle cx="109" cy="126" r="4" fill="#F48E83" opacity="0.7"/>
    <!-- Bracitos recogidos sobre el pecho -->
    <path d="M71 102 C77 92 87 88 96 92 C97 97 89 102 80 105 Z" fill="#FFA492"/>
    <path d="M113 102 C108 92 100 88 92 92 C91 97 99 102 106 105 Z" fill="#FFB7A3"/>
  `
};
