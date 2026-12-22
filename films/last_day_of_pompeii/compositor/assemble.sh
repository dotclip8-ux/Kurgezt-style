# frames + mix -> MP4, then prove that frames are unique
ffmpeg -y -v error -framerate 30 -i out/frames/%05d.jpg -i audio/mix.wav -c:v libx264 -preset slow -crf 15 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -shortest -movflags +faststart out/last_day_of_pompeii.mp4
ffprobe -v error -show_entries stream=codec_type,nb_frames,avg_frame_rate,width,height,duration -of csv out/last_day_of_pompeii.mp4
md5sum out/frames/*.jpg | awk '{print $1}' | sort | uniq -d | wc -l
