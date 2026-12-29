// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTranslationTasksResponseBodyDataConcurrencyCategories extends $dara.Model {
  /**
   * @remarks
   * The concurrency limit for the current member in this category.
   * 
   * @example
   * 1
   */
  limit?: number;
  /**
   * @remarks
   * The number of tasks being processed in this category. Each simultaneous interpretation session is counted as one task.
   * 
   * @example
   * 1
   */
  processingTaskCount?: number;
  /**
   * @remarks
   * The task category. Valid values: OFFICE, PDF_IMAGE, VIDEO, and REALTIME.
   * 
   * @example
   * OFFICE
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      limit: 'Limit',
      processingTaskCount: 'ProcessingTaskCount',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      limit: 'number',
      processingTaskCount: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTranslationTasksResponseBodyDataConcurrency extends $dara.Model {
  /**
   * @remarks
   * The concurrency limit and actual usage of translation tasks in each category for the current member.
   * 
   * @example
   * [{"Type":"OFFICE","Limit":1,"ProcessingTaskCount":1},{"Type":"PDF_IMAGE","Limit":1,"ProcessingTaskCount":0},{"Type":"VIDEO","Limit":1,"ProcessingTaskCount":0},{"Type":"REALTIME","Limit":1,"ProcessingTaskCount":0}]
   */
  categories?: ListTranslationTasksResponseBodyDataConcurrencyCategories[];
  /**
   * @remarks
   * The seat tier. Valid values: FREE, PRO, and MAX.
   * 
   * @example
   * FREE
   */
  seatTier?: string;
  static names(): { [key: string]: string } {
    return {
      categories: 'Categories',
      seatTier: 'SeatTier',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categories: { 'type': 'array', 'itemType': ListTranslationTasksResponseBodyDataConcurrencyCategories },
      seatTier: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.categories)) {
      $dara.Model.validateArray(this.categories);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTranslationTasksResponseBodyDataList extends $dara.Model {
  /**
   * @remarks
   * The time when the task was completed. The value is a 13-digit timestamp.
   * 
   * @example
   * 1782459562000
   */
  completeTime?: string;
  /**
   * @remarks
   * The number of credits consumed by the task.
   * 
   * @example
   * 81.2992
   */
  costCredits?: number;
  /**
   * @remarks
   * The time consumed by the task, in milliseconds.
   * 
   * @example
   * 196
   */
  costTime?: number;
  /**
   * @remarks
   * The ID of the creator.
   * 
   * @example
   * acc_93****c936
   */
  creator?: string;
  /**
   * @remarks
   * The name of the creator.
   * 
   * @example
   * tes_account@test.com
   */
  creatorName?: string;
  /**
   * @remarks
   * The error message returned when the task fails.
   * 
   * @example
   * device offline
   */
  errorMessage?: string;
  /**
   * @remarks
   * The failure code. This parameter has a value only when the task is blocked because no human voice is detected. Valid value: VIDEO_NO_SPEECH.
   * 
   * @example
   * VIDEO_NO_SPEECH
   */
  failureCode?: string;
  /**
   * @remarks
   * The parsed file format.
   * 
   * @example
   * PPTX
   */
  fileFormat?: string;
  /**
   * @remarks
   * The name of the file.
   * 
   * @example
   * translated_a_file.pptx
   */
  fileName?: string;
  /**
   * @remarks
   * The time when the task was created. The value is a 13-digit timestamp.
   * 
   * @example
   * 1782459562000
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The ID of the organization.
   * 
   * @example
   * org_c6******cdc2ce7
   */
  orgId?: string;
  /**
   * @remarks
   * The address of the source file.
   * 
   * @example
   * translated_a_file.pptx
   */
  originalFileName?: string;
  /**
   * @remarks
   * The page count of the uploaded file.
   * 
   * @example
   * 21
   */
  pageCount?: number;
  /**
   * @remarks
   * The progress of the task.
   * 
   * @example
   * 61
   */
  progress?: number;
  /**
   * @remarks
   * The language of the source file.
   * 
   * @example
   * zh
   */
  sourceLanguage?: string;
  /**
   * @remarks
   * The start time of the task. The value is a 13-digit timestamp.
   * 
   * @example
   * 1782459562000
   */
  startTime?: string;
  /**
   * @remarks
   * The status of the task. Valid values:
   * - CANCELLED: The task is canceled.
   * - COMPLETED: The task is completed.
   * - FAILED: The task failed.
   * - PROCESSING: The task is being processed.
   * - PENDING: The task is pending.
   * - ANALYZED: The task is analyzed.
   * 
   * @example
   * CANCELLED
   */
  status?: string;
  /**
   * @remarks
   * The target language.
   * 
   * @example
   * en
   */
  targetLanguage?: string;
  /**
   * @remarks
   * The ID of the translation task.
   * 
   * @example
   * f9c35b0453b
   */
  taskId?: string;
  /**
   * @remarks
   * The type of the task. Valid values:
   * 
   * - DOCUMENT: Document.
   * 
   * @example
   * DOCUMENT
   */
  taskType?: string;
  /**
   * @remarks
   * The translation template. Valid values:
   * - common: General.
   * 
   * @example
   * common
   */
  template?: string;
  /**
   * @remarks
   * The word count of the uploaded file.
   * 
   * @example
   * 1600
   */
  wordCount?: number;
  /**
   * @remarks
   * The ID of the workspace.
   * 
   * @example
   * 6458351*****0cc5
   */
  workSpaceId?: string;
  static names(): { [key: string]: string } {
    return {
      completeTime: 'CompleteTime',
      costCredits: 'CostCredits',
      costTime: 'CostTime',
      creator: 'Creator',
      creatorName: 'CreatorName',
      errorMessage: 'ErrorMessage',
      failureCode: 'FailureCode',
      fileFormat: 'FileFormat',
      fileName: 'FileName',
      gmtCreate: 'GmtCreate',
      orgId: 'OrgId',
      originalFileName: 'OriginalFileName',
      pageCount: 'PageCount',
      progress: 'Progress',
      sourceLanguage: 'SourceLanguage',
      startTime: 'StartTime',
      status: 'Status',
      targetLanguage: 'TargetLanguage',
      taskId: 'TaskId',
      taskType: 'TaskType',
      template: 'Template',
      wordCount: 'WordCount',
      workSpaceId: 'WorkSpaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      completeTime: 'string',
      costCredits: 'number',
      costTime: 'number',
      creator: 'string',
      creatorName: 'string',
      errorMessage: 'string',
      failureCode: 'string',
      fileFormat: 'string',
      fileName: 'string',
      gmtCreate: 'string',
      orgId: 'string',
      originalFileName: 'string',
      pageCount: 'number',
      progress: 'number',
      sourceLanguage: 'string',
      startTime: 'string',
      status: 'string',
      targetLanguage: 'string',
      taskId: 'string',
      taskType: 'string',
      template: 'string',
      wordCount: 'number',
      workSpaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTranslationTasksResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The concurrent usage of the current member. This parameter is returned only when UseNewCommercialFlow is set to true.
   * 
   * @example
   * {"SeatTier":"FREE","Categories":[{"Type":"OFFICE","Limit":1,"ProcessingTaskCount":1}]}
   */
  concurrency?: ListTranslationTasksResponseBodyDataConcurrency;
  /**
   * @remarks
   * The data list.
   */
  list?: ListTranslationTasksResponseBodyDataList[];
  /**
   * @remarks
   * The maximum number of results to return per query when you use the NextToken parameter for pagination.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next query. Valid values:
   * - If **NextToken** is empty, no next query is available.
   * - If **NextToken** returns a value, the value is the token for the next query.
   * 
   * @example
   * AAAAAVpfrV4aVmra0dxbtRB74lmSGzegoejeIqxIET/WdX50
   */
  nextToken?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 5
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      concurrency: 'Concurrency',
      list: 'List',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      concurrency: ListTranslationTasksResponseBodyDataConcurrency,
      list: { 'type': 'array', 'itemType': ListTranslationTasksResponseBodyDataList },
      maxResults: 'number',
      nextToken: 'string',
      total: 'number',
    };
  }

  validate() {
    if(this.concurrency && typeof (this.concurrency as any).validate === 'function') {
      (this.concurrency as any).validate();
    }
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListTranslationTasksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response code.
   * 
   * @example
   * success
   */
  code?: string;
  /**
   * @remarks
   * The business data.
   */
  data?: ListTranslationTasksResponseBodyData;
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 50ABF118-2F9D-51DF-B1FB-1E389817DC47
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * True
   */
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
      code: 'string',
      data: ListTranslationTasksResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

