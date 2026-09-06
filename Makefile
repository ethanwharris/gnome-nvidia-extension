# SPDX-License-Identifier: GPL-3.0-or-later
# SPDX-FileCopyrightText: Contributors to the gnome-nvidia-extension project.

all:
	glib-compile-schemas src/nvidiautil@tiiehenry.github.io/schemas/
	cd src/nvidiautil@tiiehenry.github.io && zip -r nvidiautil@tiiehenry.github.io.zip * && mv nvidiautil@tiiehenry.github.io.zip ../..

install:
	mkdir -p ~/.local/share/gnome-shell/extensions
	cp -r src/nvidiautil@tiiehenry.github.io ~/.local/share/gnome-shell/extensions/
