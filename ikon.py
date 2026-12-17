# Uygulama ikonu: füme zemin, halka (ana ekrandaki halkalar), içinde yükselen üç çubuk.
import cairocffi as cairo, sys
def hx(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16)/255 for i in (0,2,4))
def ciz(n, yol, pad=0.0, koseli=True):
    s=cairo.ImageSurface(cairo.FORMAT_ARGB32,n,n); c=cairo.Context(s)
    c.set_source_rgb(*hx('#4A4A46')); c.rectangle(0,0,n,n); c.fill()  # iOS köşeyi kendisi yuvarlar
    k=n*(1-2*pad); o=n*pad; cx=cy=n/2
    R=k*0.34
    c.set_source_rgb(*hx('#D5C4AE')); c.set_line_width(k*0.035); c.arc(cx,cy,R+k*0.045,0,6.2832); c.stroke()
    c.set_source_rgb(*hx('#6B4A2E')); c.arc(cx,cy,R,0,6.2832); c.fill()
    w=k*0.075; g=k*0.05; base=cy+k*0.115; hs=[k*0.12,k*0.19,k*0.27]
    x0=cx-(3*w+2*g)/2
    for i,h in enumerate(hs):
        x=x0+i*(w+g); c.set_source_rgb(*hx('#F3EADF'))
        r=w/2; y=base-h
        c.new_sub_path(); c.arc(x+r,y+r,r,3.1416,0); c.line_to(x+w,base); c.line_to(x,base); c.close_path(); c.fill()
    s.write_to_png(yol)
ciz(180,'icons/apple-touch-icon.png'); ciz(192,'icons/icon-192.png'); ciz(512,'icons/icon-512.png'); ciz(512,'icons/maskable-512.png',pad=0.1)
