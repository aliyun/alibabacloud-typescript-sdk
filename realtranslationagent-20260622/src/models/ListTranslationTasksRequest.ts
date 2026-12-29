// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTranslationTasksRequest extends $dara.Model {
  /**
   * @remarks
   * The API key that serves as the identity for member accounts. You can obtain the API key from the Ruiyibao console.
   * 
   * @example
   * sk-1***s
   */
  APIKey?: string;
  /**
   * @remarks
   * The end time of the task. Format: YYYY-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-06-27 00:00:00
   */
  endTime?: string;
  /**
   * @remarks
   * The maximum number of results to return per query when you use the NextToken parameter for pagination.
   * 
   * Valid values: 1 to 100.
   * 
   * Default value: 10.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * AAAAAV3MpHK1AP0pfERHZN5pu6lkCoZlXVoygoU1omMcKBVc
   */
  nextToken?: string;
  /**
   * @remarks
   * The name of the source file.
   * 
   * @example
   * translated_a_file.pptx
   */
  originalFileName?: string;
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
   * The start time of the task. Format: YYYY-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-06-26 00:00:00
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
   * PROCESSING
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
   * The ID of the translation task, which is obtained from the TaskId returned by UploadTranslationFile.
   * 
   * @example
   * f9c35b0453b
   */
  taskId?: string;
  /**
   * @remarks
   * Specifies whether to use the new commercial flow. If you set this parameter to true, the seat tier of the current member and the concurrent usage of each task type are returned. If you set this parameter to false or leave it empty, the original list query is used.
   * 
   * @example
   * true
   */
  useNewCommercialFlow?: boolean;
  static names(): { [key: string]: string } {
    return {
      APIKey: 'APIKey',
      endTime: 'EndTime',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      originalFileName: 'OriginalFileName',
      sourceLanguage: 'SourceLanguage',
      startTime: 'StartTime',
      status: 'Status',
      targetLanguage: 'TargetLanguage',
      taskId: 'TaskId',
      useNewCommercialFlow: 'UseNewCommercialFlow',
    };
  }

  static types(): { [key: string]: any } {
    return {
      APIKey: 'string',
      endTime: 'string',
      maxResults: 'number',
      nextToken: 'string',
      originalFileName: 'string',
      sourceLanguage: 'string',
      startTime: 'string',
      status: 'string',
      targetLanguage: 'string',
      taskId: 'string',
      useNewCommercialFlow: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

