/* 모든 파일이 화면(VIEWS)·탭(TABS)·render 덮어쓰기를 마친 뒤에 첫 화면을 그려요 */
/* 'ㄷ'처럼 자음만 저장된 이름은 반은 그대로 두고 이름만 다시 받아요 */
cur=S.fixName?{v:'story',n:3,name:'',band:S.band}:S.seen?{v:'home'}:{v:'story',n:0};render();
