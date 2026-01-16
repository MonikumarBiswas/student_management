class grade {

  gpa = {
    "A+": 4.0,
    'A': 3.75,
    "A-": 3.5,
    "B+": 3.25,
    'B': 3.0,
    "B-": 2.75,
    "C+": 2.5,
    'C': 2.25,
    "C-": 2.0,
  };

  getGrade(cgpa) {
    if (cgpa < 2.0) {
      return "F";
    }

    if(cgpa < 0.0 || cgpa > 4.00){
       console.log("invalid range") ;
       return ; 
    }

    for (let i in this.gpa) {
      if (cgpa >= this.gpa[i] ) {
        return i;
      }
    }
  }
}

class marks extends grade{
    constructor(courselist ,student ){
      super() ; 
      this.courselist = courselist ; 
      this.student = student ; 
    }

    calculateGrade(val){
      console.log( super.getGrade(val) ) ; 
    }
   
   
   obtainedgrade( course , grade){
     this.student.gradelist.push((grade * course.course_credit)) ;
   }

}


class student extends marks {
   
  constructor(name, email, department) {
    super(name) ; 
    this.name = name;
    this.email = email;
    this.department = department;
    this.gradelist = []
  }
   courses = {} ;
   courselist = [] ; 
   cgpa = 0.00 ; 

   showDetails(){
     return {
        name : this.name ,
        department : this.department ,
        cgpa : this.cgpa ,
        courses : this.courselist 
        
     }
   }

   addCourse(course){
     
      this.courselist.push( this.courses[this.name] = course ); 
      this.courses = {} ;
   }



   calculateCgpa(){
       let total_grade =  0 , obtained_total_grade = 0   ; 
        for(let i in this.courselist){
            total_grade += this.courselist[i].course_credit ; 
        }
       
        for(let i = 0 ; i < this.gradelist.length ; i++){
          obtained_total_grade += this.gradelist[i]; 
        }

        this.cgpa = obtained_total_grade / total_grade ;
        console.log(this.cgpa) ;
        
        
   }

}

class course {
  constructor(course_name, course_ID, course_credit ,  course_dept , teacher_name) {
    this.course_name = course_name;
    this.course_ID = course_ID;
    this.course_credit = course_credit ; 
    this.course_dept = course_dept;
    this.teacher_name = teacher_name; 
  }
}

let stu1 = new student("Monikumar" ,"abc@gmail.com" , "CSE" ) ;
console.log(stu1) ;
let course1 = new course("Data Science" ,  "cse-3310" , 2 ,  "CSE" , "Sadia") ;
stu1.addCourse(course1) ;
let course2 = new course("Data Structure" , "cse-3311" , 3 ,  "CSE" , "Mishal") ;
stu1.addCourse(course2) ;
console.log(stu1) ;

let marks1 = new marks(stu1.courselist , stu1) ; 
marks1.obtainedgrade(course2 , 3.80) ;
marks1.obtainedgrade(course1 , 4.00) ; 
console.log(stu1.calculateCgpa()) ;




