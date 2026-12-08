import {useState} from 'react';
import {Keyboard,Modal,Pressable,ScrollView,StyleSheet,Text,View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {COLORS as C} from '../theme/colors';
import {friendlyDate,localDate} from '../utils/format';
import {Button,Pill,s} from './ui';

type Field = 'date' | 'start' | 'end';
type Props = Record<Field,string> & {
  errors: Partial<Record<Field,string>>;
  onChange: (field:Field,value:string)=>void;
};

const labels={date:'Tanggal perjalanan',start:'Mulai',end:'Selesai'};
const weekdays=['Sen','Sel','Rab','Kam','Jum','Sab','Min'];
const times=Array.from({length:48},(_,i)=>`${String(Math.floor(i/2)).padStart(2,'0')}:${i%2?'30':'00'}`);
const endTimes=[...times,'23:59'];

export function PlannerDateTime({date,start,end,errors,onChange}:Props) {
  const [active,setActive]=useState<Field|null>(null);
  const [month,setMonth]=useState(()=>new Date(`${date.slice(0,7)}-01T12:00:00Z`));
  const today=localDate();
  const displayed={date:friendlyDate(date),start,end};
  const year=month.getUTCFullYear(),monthIndex=month.getUTCMonth();
  const offset=(month.getUTCDay()+6)%7;
  const daysInMonth=new Date(Date.UTC(year,monthIndex+1,0)).getUTCDate();
  const weeks=Array.from({length:Math.ceil((offset+daysInMonth)/7)},(_,week)=>
    weekdays.map((_,day)=>week*7+day-offset+1));
  const timeChoices=active==='end'?endTimes.filter(time=>time>start):times;
  const selectedTime=active==='end'?end:start;
  const selectedRow=Math.max(0,Math.floor(timeChoices.indexOf(selectedTime)/4));

  function open(field:Field) {
    Keyboard.dismiss();
    if(field==='date')setMonth(new Date(`${date.slice(0,7)}-01T12:00:00Z`));
    setActive(field);
  }

  function pick(value:string) {
    if(!active)return;
    onChange(active,value);
    setActive(null);
  }

  function fieldButton(field:Field) {
    return <View style={styles.field}>
      <Text style={s.h3}>{labels[field]}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={labels[field]}
        accessibilityValue={{text:displayed[field]}} onPress={()=>open(field)}
        style={[styles.trigger,errors[field]?styles.invalid:null]}>
        <Text style={styles.triggerText}>{displayed[field]}</Text>
        <Ionicons name={field==='date'?'calendar-outline':'time-outline'} size={19} color={C.primary}/>
      </Pressable>
      {errors[field]?<Text accessibilityRole="alert" style={styles.error}>{errors[field]}</Text>:null}
    </View>;
  }

  return <>
    {fieldButton('date')}
    <View style={styles.fieldRow}>{fieldButton('start')}{fieldButton('end')}</View>
    {active?<Modal visible transparent animationType="fade" onRequestClose={()=>setActive(null)}>
      <View style={styles.overlay}>
        <View accessibilityViewIsModal style={[s.card,styles.dialog]}>
          {active==='date'?<>
            <View style={s.between}>
              <Pressable accessibilityRole="button" accessibilityLabel="Bulan sebelumnya" style={styles.arrow}
                onPress={()=>setMonth(new Date(Date.UTC(year,monthIndex-1,1,12)))}>
                <Ionicons name="chevron-back" size={20} color={C.primary}/>
              </Pressable>
              <Text style={s.h3}>{month.toLocaleDateString('id-ID',{month:'long',year:'numeric',timeZone:'UTC'})}</Text>
              <Pressable accessibilityRole="button" accessibilityLabel="Bulan berikutnya" style={styles.arrow}
                onPress={()=>setMonth(new Date(Date.UTC(year,monthIndex+1,1,12)))}>
                <Ionicons name="chevron-forward" size={20} color={C.primary}/>
              </Pressable>
            </View>
            <View style={styles.calendarRow}>{weekdays.map(day=><Text key={day} style={styles.weekday}>{day}</Text>)}</View>
            {weeks.map((week,index)=><View key={index} style={styles.calendarRow}>
              {week.map(day=>{
                if(day<1||day>daysInMonth)return <View key={day} style={styles.day}/>;
                const value=new Date(Date.UTC(year,monthIndex,day)).toISOString().slice(0,10);
                const selected=value===date;
                return <Pressable key={day} accessibilityRole="button" accessibilityLabel={friendlyDate(value)}
                  accessibilityState={{selected}} onPress={()=>pick(value)}
                  style={[styles.day,value===today?styles.today:null,selected?styles.selectedDay:null]}>
                  <Text style={[s.body,selected?styles.selectedText:null]}>{day}</Text>
                </Pressable>;
              })}
            </View>)}
          </>:<>
            <Text style={s.h2}>{active==='start'?'Pilih jam mulai':'Pilih jam selesai'}</Text>
            <ScrollView style={styles.timeScroller} contentContainerStyle={styles.timeGrid}
              contentOffset={{x:0,y:Math.max(0,selectedRow-1)*48}} keyboardShouldPersistTaps="handled">
              {timeChoices.map(time=><View key={time} style={styles.timeCell}>
                <Pill text={time} active={time===selectedTime} onPress={()=>pick(time)}/>
              </View>)}
            </ScrollView>
          </>}
          <Button title="Batal" variant="outline" onPress={()=>setActive(null)}/>
        </View>
      </View>
    </Modal>:null}
  </>;
}

const styles=StyleSheet.create({
  field:{flex:1,gap:7},
  fieldRow:{flexDirection:'row',gap:12},
  trigger:{...s.between,minHeight:49,borderWidth:1,borderColor:C.border,borderRadius:13,paddingHorizontal:12},
  triggerText:{...s.body,flexShrink:1},
  invalid:{borderColor:C.red},
  error:{...s.small,color:C.red},
  overlay:{flex:1,backgroundColor:'rgba(35,35,58,0.38)',alignItems:'center',justifyContent:'center',padding:12},
  dialog:{width:'100%',maxWidth:400,padding:12,gap:8},
  arrow:{minWidth:44,minHeight:44,alignItems:'center',justifyContent:'center'},
  calendarRow:{flexDirection:'row'},
  weekday:{...s.small,flex:1,textAlign:'center'},
  day:{flex:1,minHeight:42,alignItems:'center',justifyContent:'center',borderRadius:10,borderWidth:1,borderColor:'transparent'},
  today:{borderColor:C.primary},
  selectedDay:{backgroundColor:C.primary},
  selectedText:{color:C.card},
  timeScroller:{maxHeight:288},
  timeGrid:{flexDirection:'row',flexWrap:'wrap',rowGap:6},
  timeCell:{width:'25%',paddingHorizontal:2},
});
