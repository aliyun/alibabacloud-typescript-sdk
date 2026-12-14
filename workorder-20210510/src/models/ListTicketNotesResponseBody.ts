// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTicketNotesResponseBodyDataDataInfo extends $dara.Model {
  content?: string;
  schema?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      schema: 'Schema',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      schema: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTicketNotesResponseBodyDataUserInfo extends $dara.Model {
  role?: number;
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      role: 'Role',
      userName: 'UserName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      role: 'number',
      userName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTicketNotesResponseBodyData extends $dara.Model {
  createTime?: number;
  dataInfo?: ListTicketNotesResponseBodyDataDataInfo;
  dialogId?: number;
  status?: number;
  tip?: string;
  type?: number;
  userInfo?: ListTicketNotesResponseBodyDataUserInfo;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      dataInfo: 'DataInfo',
      dialogId: 'DialogId',
      status: 'Status',
      tip: 'Tip',
      type: 'Type',
      userInfo: 'UserInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'number',
      dataInfo: ListTicketNotesResponseBodyDataDataInfo,
      dialogId: 'number',
      status: 'number',
      tip: 'string',
      type: 'number',
      userInfo: ListTicketNotesResponseBodyDataUserInfo,
    };
  }

  validate() {
    if(this.dataInfo && typeof (this.dataInfo as any).validate === 'function') {
      (this.dataInfo as any).validate();
    }
    if(this.userInfo && typeof (this.userInfo as any).validate === 'function') {
      (this.userInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTicketNotesResponseBody extends $dara.Model {
  code?: number;
  data?: ListTicketNotesResponseBodyData[];
  message?: string;
  requestId?: string;
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      data: { 'type': 'array', 'itemType': ListTicketNotesResponseBodyData },
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

