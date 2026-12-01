// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGovernObjectsResponseBodyPageResultDataOwners extends $dara.Model {
  /**
   * @remarks
   * The display name of the user.
   * 
   * @example
   * Yang Jing2088252351182803
   */
  displayName?: string;
  /**
   * @remarks
   * The ID of the user.
   * 
   * @example
   * 123456
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      displayName: 'DisplayName',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      displayName: 'string',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGovernObjectsResponseBodyPageResultDataProblem extends $dara.Model {
  /**
   * @remarks
   * The ID of the object.
   * 
   * @example
   * 9223058119411358258
   */
  objectId?: string;
  /**
   * @remarks
   * The ID of the parent object.
   * 
   * @example
   * 913836
   */
  parentObjectId?: string;
  /**
   * @remarks
   * The contact email for the governance issue.
   * 
   * @example
   * 126983612986391@gamail.com
   */
  problemContactMail?: string;
  /**
   * @remarks
   * The other contact information for the governance issue.
   * 
   * @example
   * Li Si
   */
  problemContactOther?: string;
  /**
   * @remarks
   * The contact phone number for the governance issue.
   * 
   * @example
   * 16278902467
   */
  problemContactPhone?: string;
  /**
   * @remarks
   * The description of the governance issue.
   * 
   * @example
   * Governance issue description
   */
  problemDesc?: string;
  /**
   * @remarks
   * The method used to submit the issue.
   * 
   * @example
   * SYSTEM
   */
  problemSubmitType?: string;
  /**
   * @remarks
   * The user who submitted the issue.
   * 
   * @example
   * 123456
   */
  problemSubmitter?: string;
  /**
   * @remarks
   * The username of the user who submitted the issue.
   * 
   * @example
   * Zhang San
   */
  problemSubmitterUserName?: string;
  /**
   * @remarks
   * The type of the governance issue.
   */
  problemTypes?: string[];
  static names(): { [key: string]: string } {
    return {
      objectId: 'ObjectId',
      parentObjectId: 'ParentObjectId',
      problemContactMail: 'ProblemContactMail',
      problemContactOther: 'ProblemContactOther',
      problemContactPhone: 'ProblemContactPhone',
      problemDesc: 'ProblemDesc',
      problemSubmitType: 'ProblemSubmitType',
      problemSubmitter: 'ProblemSubmitter',
      problemSubmitterUserName: 'ProblemSubmitterUserName',
      problemTypes: 'ProblemTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      objectId: 'string',
      parentObjectId: 'string',
      problemContactMail: 'string',
      problemContactOther: 'string',
      problemContactPhone: 'string',
      problemDesc: 'string',
      problemSubmitType: 'string',
      problemSubmitter: 'string',
      problemSubmitterUserName: 'string',
      problemTypes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.problemTypes)) {
      $dara.Model.validateArray(this.problemTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGovernObjectsResponseBodyPageResultDataRelatedKnowledge extends $dara.Model {
  /**
   * @remarks
   * The cause of the issue.
   * 
   * @example
   * Host exception, instance migrated with data loss
   */
  cause?: string;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Store scheduled power-on and power-off business domain grayscale list\n
   */
  desc?: string;
  /**
   * @remarks
   * The ID of the knowledge.
   * 
   * @example
   * -341426256859
   */
  knowledgeId?: number;
  /**
   * @remarks
   * The owner.
   * 
   * @example
   * -mnneiiwtemj-wjuggee
   */
  owner?: string;
  /**
   * @remarks
   * The name of the owner.
   * 
   * @example
   * buc_459782
   */
  ownerName?: string;
  /**
   * @remarks
   * The Solutions.
   * 
   * @example
   * {"Type":"text","Value":"OSS public network access"}
   */
  solution?: string;
  /**
   * @remarks
   * The title.
   * 
   * @example
   * Makassar International Eight Festival & Forum (F8 Makassar)
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      cause: 'Cause',
      desc: 'Desc',
      knowledgeId: 'KnowledgeId',
      owner: 'Owner',
      ownerName: 'OwnerName',
      solution: 'Solution',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cause: 'string',
      desc: 'string',
      knowledgeId: 'number',
      owner: 'string',
      ownerName: 'string',
      solution: 'string',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGovernObjectsResponseBodyPageResultData extends $dara.Model {
  /**
   * @remarks
   * The time when the report was submitted.
   * 
   * @example
   * 2026-08-31 10:10:59
   */
  commitTime?: string;
  /**
   * @remarks
   * The ID of the governance object.
   * 
   * @example
   * 139487419630
   */
  governItemId?: number;
  /**
   * @remarks
   * The ID of the governance object.
   * 
   * @example
   * -643545112181
   */
  governObjectId?: number;
  /**
   * @remarks
   * Indicates whether rectification is in progress.
   */
  isRectify?: boolean;
  /**
   * @remarks
   * The list of owners.
   */
  owners?: ListGovernObjectsResponseBodyPageResultDataOwners[];
  /**
   * @remarks
   * The governance issue object.
   */
  problem?: ListGovernObjectsResponseBodyPageResultDataProblem;
  /**
   * @remarks
   * The property values.
   * 
   * @example
   * {"status":"NEW","govern_object_id":"913836"}
   */
  properties?: { [key: string]: any };
  /**
   * @remarks
   * The ID of the rectification.
   * 
   * @example
   * -787032739353
   */
  rectifyId?: number;
  /**
   * @remarks
   * The name of the rectification.
   * 
   * @example
   * Test rectification
   */
  rectifyName?: string;
  /**
   * @remarks
   * The remediation status.
   * 
   * @example
   * NEW
   */
  rectifyStatus?: string;
  /**
   * @remarks
   * The related knowledge base.
   */
  relatedKnowledge?: ListGovernObjectsResponseBodyPageResultDataRelatedKnowledge[];
  /**
   * @remarks
   * The status of the governance object.
   * 
   * @example
   * Success
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      commitTime: 'CommitTime',
      governItemId: 'GovernItemId',
      governObjectId: 'GovernObjectId',
      isRectify: 'IsRectify',
      owners: 'Owners',
      problem: 'Problem',
      properties: 'Properties',
      rectifyId: 'RectifyId',
      rectifyName: 'RectifyName',
      rectifyStatus: 'RectifyStatus',
      relatedKnowledge: 'RelatedKnowledge',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commitTime: 'string',
      governItemId: 'number',
      governObjectId: 'number',
      isRectify: 'boolean',
      owners: { 'type': 'array', 'itemType': ListGovernObjectsResponseBodyPageResultDataOwners },
      problem: ListGovernObjectsResponseBodyPageResultDataProblem,
      properties: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      rectifyId: 'number',
      rectifyName: 'string',
      rectifyStatus: 'string',
      relatedKnowledge: { 'type': 'array', 'itemType': ListGovernObjectsResponseBodyPageResultDataRelatedKnowledge },
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.owners)) {
      $dara.Model.validateArray(this.owners);
    }
    if(this.problem && typeof (this.problem as any).validate === 'function') {
      (this.problem as any).validate();
    }
    if(this.properties) {
      $dara.Model.validateMap(this.properties);
    }
    if(Array.isArray(this.relatedKnowledge)) {
      $dara.Model.validateArray(this.relatedKnowledge);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGovernObjectsResponseBodyPageResult extends $dara.Model {
  /**
   * @remarks
   * The paged list of governance objects.
   */
  data?: ListGovernObjectsResponseBodyPageResultData[];
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 68
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListGovernObjectsResponseBodyPageResultData },
      totalCount: 'number',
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

export class ListGovernObjectsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The backend response code.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The HTTP response code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The details of the backend response exception.
   * 
   * @example
   * internal error
   */
  message?: string;
  /**
   * @remarks
   * The paged query result.
   */
  pageResult?: ListGovernObjectsResponseBodyPageResult;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 82E78D6B-AA8F-1FEF-8AA3-5C9DA2A79140
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      pageResult: 'PageResult',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      message: 'string',
      pageResult: ListGovernObjectsResponseBodyPageResult,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.pageResult && typeof (this.pageResult as any).validate === 'function') {
      (this.pageResult as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

