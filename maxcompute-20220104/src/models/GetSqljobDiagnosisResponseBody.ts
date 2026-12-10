// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSQLJobDiagnosisResponseBodyDataSceneResults extends $dara.Model {
  /**
   * @remarks
   * The detailed diagnostic description for the current scenario.
   * 
   * @example
   * The column example_column cannot be parsed. Check whether the column exists and whether the column name in the query statement is correct
   */
  description?: string;
  /**
   * @remarks
   * The parameters of the diagnostic scenario. The key is the parameter name of the description template, and the value is the text used for display.
   * 
   * @example
   * {}
   */
  params?: { [key: string]: string };
  /**
   * @remarks
   * The display name of the diagnostic scenario.
   * 
   * @example
   * Syntax parsing exception
   */
  scene?: string;
  /**
   * @remarks
   * The identifier of the job diagnostic scenario.
   * 
   * @example
   * SemanticAnalysisException
   */
  sceneTag?: string;
  /**
   * @remarks
   * The summary of the diagnostic results for the current scenario.
   * 
   * @example
   * ODPS-0130071: Semantic analysis exception - column example_column cannot be resolved
   */
  summary?: string;
  /**
   * @remarks
   * The type of the diagnostic scenario, such as WARNING or ERROR.
   * 
   * @example
   * WARNING
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      params: 'params',
      scene: 'scene',
      sceneTag: 'sceneTag',
      summary: 'summary',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      params: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      scene: 'string',
      sceneTag: 'string',
      summary: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.params) {
      $dara.Model.validateMap(this.params);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSQLJobDiagnosisResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the diagnosed job instance.
   * 
   * @example
   * 20250101000000000g0000000001
   */
  instanceId?: string;
  /**
   * @remarks
   * The real-time diagnostic task ID.
   * 
   * @example
   * 5f6db3ed-0331-30a1-b657-b64621d1eb15
   */
  jobInsightId?: string;
  /**
   * @remarks
   * The name of the project to which the diagnosed job belongs.
   * 
   * @example
   * demo_project
   */
  projectName?: string;
  /**
   * @remarks
   * The list of results for job diagnostic scenarios.
   * 
   * @example
   * []
   */
  sceneResults?: GetSQLJobDiagnosisResponseBodyDataSceneResults[];
  static names(): { [key: string]: string } {
    return {
      instanceId: 'instanceId',
      jobInsightId: 'jobInsightId',
      projectName: 'projectName',
      sceneResults: 'sceneResults',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      jobInsightId: 'string',
      projectName: 'string',
      sceneResults: { 'type': 'array', 'itemType': GetSQLJobDiagnosisResponseBodyDataSceneResults },
    };
  }

  validate() {
    if(Array.isArray(this.sceneResults)) {
      $dara.Model.validateArray(this.sceneResults);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSQLJobDiagnosisResponseBody extends $dara.Model {
  /**
   * @remarks
   * The diagnostic results of the SQL job.
   */
  data?: GetSQLJobDiagnosisResponseBodyData;
  /**
   * @remarks
   * The error code. This parameter is empty if the request is successful.
   * 
   * @example
   * NO_PERMISSION
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. This parameter is empty if the request is successful.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code in the response body. This parameter is empty if the query is successful.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the request, which can be used for troubleshooting.
   * 
   * @example
   * 4C10A9B2-301D-4D8F-A772-7EC99C000001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetSQLJobDiagnosisResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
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

