const name = ["黄霖然","欧阳子涵","郑涛情","杜建轩","廖安丽","李晨睿","邢艺航","郭子轩","楚竣程","胡文浩","黄子骞","杨斯仡","池乐萱","黄瀚仪","欧阳旭东","徐乙喆","黄睿一","邹子堃","孔蕊颖","钟依婷","杨梦洁","李轩宇","唐黎祥","易浩宇","荆仁杰","刘玉嘻","樊佳妮","李芸茜","王思涵","周辰浩渝","罗泽林","刘铭凯","苏奕恺","何佳心","张勤林","李林璋","胡洋","唐智鑫","杨孝泽","李均瑞","周文静","张恬欣","朱正楠","刘轩越","周峻霆","何睿","尹诚","林珊羽","胡嘉慧"];
const star = [3,3,3,3,3,5,3,5,3,3,3,3,3,3,3,3,3,3,3,3,5,3,3,3,3,3,3,5,3,3,3,3,5,3,3,3,3,3,5,3,3,3,5,3,3,3,3,3,3];
const maxHistory = 10;
const version = 4;
//配置文件编辑器：
// https://kdxhub.github.io/random_name_picker/comfig-spawn.html
// 根目录下config-spawn.html
function DisableStart(Reazon){document.getElementById('main-loadedList').innerHTML=Reazon;document.getElementById('start').disabled=true;document.getElementById('startButtonTips').innerHTML="引擎故障…";document.getElementById('startGuidancePrompt').innerHTML="请联系管理员/电教委以获取支持"};console.log("name长度="+name.length);console.log("star长度="+star.length);document.getElementById('main-loadedList').innerHTML="共计"+name.length+"名幸运儿，抽取概率均等";if(star.length!=name.length){DisableStart("E04.部署错误。数组「name」与「star」长度不等。")};if(star.length<=10){DisableStart("E05.部署错误。待选项太少（"+star.length+"项）<br>至少需要11项。")};configLoaded();
