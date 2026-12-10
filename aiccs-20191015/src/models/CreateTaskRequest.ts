// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The call string, which includes the callee information and parameter list. Valid values:
   * 
   * - **LIST**: `05715678****,05715679****`
   * - **JSON**: `{"ParamNames":["name","age"],"CalleeList":[{"Callee":"1810000****","Params":["Zhang San","20"]},{"Callee":"1810001****","Params":["Li Si","21"]}]}`. ParamNames represents the list of parameter names, and Params represents the list of parameter values.
   * 
   * > - The order of the parameter name list and the parameter value list must match.  
   * - A maximum of 1,000 callee numbers are supported.
   * 
   * @example
   * {"ParamNames":["name","age"],"CalleeList":[{"Callee":"1810000****","Params":["Zhang San","20"]},{"Callee":"1810001****","Params":["Li Si","21"]}]}
   */
  callString?: string;
  /**
   * @remarks
   * The type of the call string. Valid values:
   * 
   * - **LIST**
   * - **JSON**
   * 
   * This parameter is required.
   * 
   * @example
   * JSON
   */
  callStringType?: string;
  /**
   * @remarks
   * The caller ID for outbound calls.
   * 
   * > The number must be purchased. Separate multiple numbers with commas (,).
   * 
   * This parameter is required.
   * 
   * @example
   * 0571****5678,0571****5679
   */
  caller?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The number of redial attempts.
   * 
   * @example
   * 2
   */
  retryCount?: number;
  /**
   * @remarks
   * Specifies whether to automatically redial. Valid values:
   * 
   * - **1**: Redial.
   * - **0**: Do not redial.
   * 
   * @example
   * 1
   */
  retryFlag?: number;
  /**
   * @remarks
   * The redial interval. Unit: minutes. The value must be greater than 1.
   * 
   * @example
   * 2
   */
  retryInterval?: number;
  /**
   * @remarks
   * The call statuses that require redialing. Separate multiple statuses with commas (,). Valid values:
   * 
   * - **200010**: Power off.
   * - **200011**: Service suspended.
   * - **200002**: Busy.
   * - **200012**: Call failure.
   * - **200005**: Unreachable.
   * - **200003**: No answer.
   * 
   * @example
   * 200010,200011
   */
  retryStatusCode?: string;
  /**
   * @remarks
   * The ID of the chatbot (script ID). This parameter specifies the chatbot script used to initiate the call.
   * 
   * You can obtain the script ID on the [Script Management](https://aiccs.console.aliyun.com/patter/list) page in the console.
   * 
   * This parameter is required.
   * 
   * @example
   * 12****
   */
  robotId?: string;
  /**
   * @remarks
   * The number of concurrent calls (number of agents).
   * 
   * This parameter is required.
   * 
   * @example
   * 3
   */
  seatCount?: string;
  /**
   * @remarks
   * Specifies whether to start the task immediately. Valid values:
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  startNow?: boolean;
  /**
   * @remarks
   * The task name. The name supports Chinese and English characters and must be 0 to 30 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Test task
   */
  taskName?: string;
  /**
   * @remarks
   * The working days. Valid values:
   * 
   * - **1**: Monday.
   * - **2**: Tuesday.
   * - **3**: Wednesday.
   * - **4**: Thursday.
   * - **5**: Friday.
   * - **6**: Saturday.
   * - **7**: Sunday.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  workDay?: string;
  /**
   * @remarks
   * The list of working hours, accurate to the minute.
   * 
   * This parameter is required.
   * 
   * @example
   * 10:00-12:00,13:00-14:00
   */
  workTimeList?: string;
  static names(): { [key: string]: string } {
    return {
      callString: 'CallString',
      callStringType: 'CallStringType',
      caller: 'Caller',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      retryCount: 'RetryCount',
      retryFlag: 'RetryFlag',
      retryInterval: 'RetryInterval',
      retryStatusCode: 'RetryStatusCode',
      robotId: 'RobotId',
      seatCount: 'SeatCount',
      startNow: 'StartNow',
      taskName: 'TaskName',
      workDay: 'WorkDay',
      workTimeList: 'WorkTimeList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callString: 'string',
      callStringType: 'string',
      caller: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      retryCount: 'number',
      retryFlag: 'number',
      retryInterval: 'number',
      retryStatusCode: 'string',
      robotId: 'string',
      seatCount: 'string',
      startNow: 'boolean',
      taskName: 'string',
      workDay: 'string',
      workTimeList: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

