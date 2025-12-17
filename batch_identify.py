"""
Batch identify all balls by examining icons
Creates a contact sheet for faster identification
"""

from PIL import Image
import os

def create_contact_sheet():
    """Create a large contact sheet with ALL icons labeled"""
    icons_per_row = 20
    icon_size = 80  # Display size

    # Create large canvas
    canvas_width = icons_per_row * icon_size
    canvas_height = 20 * icon_size

    contact = Image.new('RGB', (canvas_width, canvas_height), 'black')

    from PIL import ImageDraw, ImageFont
    draw = ImageDraw.Draw(contact)

    for row in range(20):
        for col in range(20):
            icon_path = f'icons/icon_r{row:02d}_c{col:02d}.png'

            if os.path.exists(icon_path):
                try:
                    img = Image.open(icon_path)
                    img = img.resize((icon_size, icon_size), Image.LANCZOS)

                    x = col * icon_size
                    y = row * icon_size

                    contact.paste(img, (x, y))

                    # Add label
                    label = f'r{row}c{col}'
                    draw.text((x+2, y+2), label, fill='yellow')
                except:
                    pass

    contact.save('all_balls_contact_sheet.png')
    print("Contact sheet saved: all_balls_contact_sheet.png")

if __name__ == "__main__":
    create_contact_sheet()
