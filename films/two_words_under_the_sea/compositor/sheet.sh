# sheet.sh start step count cols width out : contact sheet from rendered frames, with frame times
i=0; l=(); for k in $(seq 0 $(($3-1))); do f=$(($1+k*$2)); l+=( -label "$(awk "BEGIN{printf \"%.2f\",$f/30}")" out/frames/$(printf %05d $f).jpg ); done; montage "${l[@]}" -tile ${4}x -geometry ${5}x+2+2 -background black -fill white -pointsize 16 $6
