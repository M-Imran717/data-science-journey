from person import Person
from date import Date
class Borrower(Person):
    def __init__(self, IdNo, Name, Address, DOB, Status):
        super().__init__(IdNo, Name, Address, DOB)
        self.__Status = Status
        self.__laon = []
    @property
    def Get_Status(self):
        return self.__Status
    @Get_Status.setter
    def Get_Status(self,status):
        self.__Status = status

    @property
    def Add_Laon(self,loan):
        if len(self.__laon) > 8:
            print('You have already borrowed 8 books : ')
            return
        else:
            self.__laon.append(loan)
    
    def __str__(self):
        loanndetails = '\n'.join([str(c) for c in self.__laon]) if self.__laon else f"no laon"
        return super().__str__() + f" | Status : {self.Get_Status} \n loan detials : {loanndetails}"

date1 = Date(1,1,2020)
borrower1 = Borrower('102','Hamza','Rawalpindi',date1,True)
print(borrower1)