var h5 = $('.card-body h5');
var p = $('.card-body p');

for (let i = 0; i < lectures.length; i++) {
  h5.eq(i).text(lectures[i].title);
  p.eq(i).text(lectures[i].professor);
}
