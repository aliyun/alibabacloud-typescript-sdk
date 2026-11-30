// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetEduHomeworkCorrectionResultResponseBodyDataQuestionResultsAnswerResultsAnswerPoints extends $dara.Model {
  /**
   * @remarks
   * The X-axis coordinate value.
   * 
   * @example
   * 120
   */
  x?: number;
  /**
   * @remarks
   * The Y-axis coordinate value.
   * 
   * @example
   * 980
   */
  y?: number;
  static names(): { [key: string]: string } {
    return {
      x: 'x',
      y: 'y',
    };
  }

  static types(): { [key: string]: any } {
    return {
      x: 'number',
      y: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEduHomeworkCorrectionResultResponseBodyDataQuestionResultsAnswerResultsCheckPoint extends $dara.Model {
  /**
   * @remarks
   * The X-axis coordinate value.
   * 
   * @example
   * 120
   */
  x?: number;
  /**
   * @remarks
   * The Y-axis coordinate value.
   * 
   * @example
   * 980
   */
  y?: number;
  static names(): { [key: string]: string } {
    return {
      x: 'x',
      y: 'y',
    };
  }

  static types(): { [key: string]: any } {
    return {
      x: 'number',
      y: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEduHomeworkCorrectionResultResponseBodyDataQuestionResultsAnswerResults extends $dara.Model {
  /**
   * @remarks
   * The coordinate group of the user answer area. It generally contains four vertex coordinates, arranged in the order of top-left, top-right, bottom-right, and bottom-left.
   * 
   * @example
   * [{"x":411,"y":257},{"x":572,"y":257},{"x":572,"y":293},{"x":411,"y":293}]
   */
  answerPoints?: GetEduHomeworkCorrectionResultResponseBodyDataQuestionResultsAnswerResultsAnswerPoints[];
  /**
   * @remarks
   * The coordinates of the grading mark point.
   * 
   * @example
   * { "x": 316, "y": 267 }
   */
  checkPoint?: GetEduHomeworkCorrectionResultResponseBodyDataQuestionResultsAnswerResultsCheckPoint;
  /**
   * @remarks
   * The grading result. Valid values:
   * 
   * - **true**: Correct.
   * - **false**: Incorrect.
   * - **unknown**: Unable to determine.
   * 
   * @example
   * true
   */
  checkResult?: string;
  /**
   * @remarks
   * The ground truth.
   * 
   * @example
   * 120
   */
  standardAnswer?: string;
  /**
   * @remarks
   * The student answer.
   * 
   * @example
   * 980
   */
  userAnswer?: string;
  static names(): { [key: string]: string } {
    return {
      answerPoints: 'answerPoints',
      checkPoint: 'checkPoint',
      checkResult: 'checkResult',
      standardAnswer: 'standardAnswer',
      userAnswer: 'userAnswer',
    };
  }

  static types(): { [key: string]: any } {
    return {
      answerPoints: { 'type': 'array', 'itemType': GetEduHomeworkCorrectionResultResponseBodyDataQuestionResultsAnswerResultsAnswerPoints },
      checkPoint: GetEduHomeworkCorrectionResultResponseBodyDataQuestionResultsAnswerResultsCheckPoint,
      checkResult: 'string',
      standardAnswer: 'string',
      userAnswer: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.answerPoints)) {
      $dara.Model.validateArray(this.answerPoints);
    }
    if(this.checkPoint && typeof (this.checkPoint as any).validate === 'function') {
      (this.checkPoint as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEduHomeworkCorrectionResultResponseBodyDataQuestionResultsQuestionPoints extends $dara.Model {
  /**
   * @remarks
   * The X-axis coordinate value.
   * 
   * @example
   * 120
   */
  x?: number;
  /**
   * @remarks
   * The Y-axis coordinate value.
   * 
   * @example
   * 980
   */
  y?: number;
  static names(): { [key: string]: string } {
    return {
      x: 'x',
      y: 'y',
    };
  }

  static types(): { [key: string]: any } {
    return {
      x: 'number',
      y: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEduHomeworkCorrectionResultResponseBodyDataQuestionResults extends $dara.Model {
  /**
   * @remarks
   * The answer points and grading results.
   */
  answerResults?: GetEduHomeworkCorrectionResultResponseBodyDataQuestionResultsAnswerResults[];
  /**
   * @remarks
   * Specifies whether the task is completed. Valid values:
   * 
   * - **true**: The task is completed.
   * - **false**: The task is not completed.
   * 
   * @example
   * true
   */
  finish?: boolean;
  /**
   * @remarks
   * The question content text, which can include LaTeX, line breaks, and whitespace.
   * 
   * @example
   * Calculate and fill in the blanks: 350+1=( ), 2800+30=( )
   */
  questionContent?: string;
  /**
   * @remarks
   * The question ID.
   * 
   * @example
   * 9f1cad5bc12b34a69eec437060235b35
   */
  questionId?: string;
  /**
   * @remarks
   * The coordinate group of the question area. It generally contains four vertex coordinates, arranged in the order of top-left, top-right, bottom-right, and bottom-left.
   * 
   * @example
   * [[{"x":65,"y":303},{"x":464,"y":304},{"x":464,"y":440},{"x":64,"y":440}]]
   */
  questionPoints?: GetEduHomeworkCorrectionResultResponseBodyDataQuestionResultsQuestionPoints[][];
  /**
   * @remarks
   * The question type.
   * 
   * @example
   * Multiple-choice question
   */
  questionType?: string;
  /**
   * @remarks
   * The question analysis and solution.
   * 
   * @example
   * Question analysis and solution
   */
  solution?: string;
  static names(): { [key: string]: string } {
    return {
      answerResults: 'answerResults',
      finish: 'finish',
      questionContent: 'questionContent',
      questionId: 'questionId',
      questionPoints: 'questionPoints',
      questionType: 'questionType',
      solution: 'solution',
    };
  }

  static types(): { [key: string]: any } {
    return {
      answerResults: { 'type': 'array', 'itemType': GetEduHomeworkCorrectionResultResponseBodyDataQuestionResultsAnswerResults },
      finish: 'boolean',
      questionContent: 'string',
      questionId: 'string',
      questionPoints: { 'type': 'array', 'itemType': { 'type': 'array', 'itemType': GetEduHomeworkCorrectionResultResponseBodyDataQuestionResultsQuestionPoints } },
      questionType: 'string',
      solution: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.answerResults)) {
      $dara.Model.validateArray(this.answerResults);
    }
    if(Array.isArray(this.questionPoints)) {
      $dara.Model.validateArray(this.questionPoints);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEduHomeworkCorrectionResultResponseBodyDataUsage extends $dara.Model {
  /**
   * @remarks
   * The number of output tokens.
   * 
   * @example
   * 1024
   */
  completionTokens?: number;
  /**
   * @remarks
   * The number of input tokens.
   * 
   * @example
   * 1024
   */
  promptTokens?: number;
  static names(): { [key: string]: string } {
    return {
      completionTokens: 'completionTokens',
      promptTokens: 'promptTokens',
    };
  }

  static types(): { [key: string]: any } {
    return {
      completionTokens: 'number',
      promptTokens: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEduHomeworkCorrectionResultResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The image rotation angle in the clockwise direction, in degrees.
   * 
   * @example
   * 0
   */
  angle?: number;
  /**
   * @remarks
   * The URL of the corrected image, which serves as the baseline for all result coordinates. If dewarp is set to false, this may be the rotated original image.
   * 
   * @example
   * https://example.com/dewarp.jpg
   */
  dewarpUrl?: string;
  /**
   * @remarks
   * The question recognition and grading results.
   */
  questionResults?: GetEduHomeworkCorrectionResultResponseBodyDataQuestionResults[];
  /**
   * @remarks
   * The task status. Valid values:
   * 
   * - **running**: The task is running.
   * - **success**: The task is successful.
   * - **failed**: The task failed.
   * 
   * @example
   * running / success / failed
   */
  status?: string;
  /**
   * @remarks
   * The unique identifier of the task.
   * 
   * @example
   * task-20261116-abc123
   */
  taskId?: string;
  /**
   * @remarks
   * The token usage, returned after the task is completed.
   */
  usage?: GetEduHomeworkCorrectionResultResponseBodyDataUsage;
  static names(): { [key: string]: string } {
    return {
      angle: 'angle',
      dewarpUrl: 'dewarpUrl',
      questionResults: 'questionResults',
      status: 'status',
      taskId: 'taskId',
      usage: 'usage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      angle: 'number',
      dewarpUrl: 'string',
      questionResults: { 'type': 'array', 'itemType': GetEduHomeworkCorrectionResultResponseBodyDataQuestionResults },
      status: 'string',
      taskId: 'string',
      usage: GetEduHomeworkCorrectionResultResponseBodyDataUsage,
    };
  }

  validate() {
    if(Array.isArray(this.questionResults)) {
      $dara.Model.validateArray(this.questionResults);
    }
    if(this.usage && typeof (this.usage as any).validate === 'function') {
      (this.usage as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEduHomeworkCorrectionResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code. A value of SUCCESS indicates normal processing. A specific error code indicates a failure.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The business data. This field is usually empty when the request fails.
   * 
   * @example
   * {
   *   "requestId": "3f1c9a52-1e2b-4c77-9a30-8f2e1d4b0a11",
   *   "code": "SUCCESS",
   *   "message": "success",
   *   "data": {
   *     "taskId": "5a77ddee890c4f3abfe95319628d45f6",
   *     "status": "running",
   *     "dewarpUrl": "https://cdn.example.com/dewarp/0aa71449.jpg?Expires=1789999999&Signature=...",
   *     "angle": 0,
   *     "questionResults": [
   *       {
   *         "questionId": "bf880a1500573dc39d7ad16900e6008b",
   *         "questionType": "Fill-in-the-blank question",
   *         "questionContent": "Calculate and fill in the blanks: 350+1=( ), 2800+30=( ).",
   *         "finish": true,
   *         "questionPoints": [
   *           [
   *             { "x": 65, "y": 303 },
   *             { "x": 464, "y": 304 },
   *             { "x": 464, "y": 440 },
   *             { "x": 64, "y": 440 }
   *           ]
   *         ],
   *         "answerResults": [
   *           {
   *             "answerPoints": [
   *               { "x": 300, "y": 330 },
   *               { "x": 450, "y": 330 },
   *               { "x": 450, "y": 400 },
   *               { "x": 300, "y": 400 }
   *             ],
   *             "userAnswer": "351",
   *             "standardAnswer": "351",
   *             "checkResult": "true",
   *             "checkPoint": { "x": 425, "y": 350 }
   *           },
   *           {
   *             "answerPoints": [
   *               { "x": 300, "y": 330 },
   *               { "x": 450, "y": 330 },
   *               { "x": 450, "y": 400 },
   *               { "x": 300, "y": 400 }
   *             ],
   *             "userAnswer": "283",
   *             "standardAnswer": "2830",
   *             "checkResult": "false",
   *             "checkPoint": { "x": 425, "y": 390 }
   *           }
   *         ],
   *         "solution": "350+1=351; 2800+30=2830."
   *       },
   *       {
   *         "questionId": "9f1cad5bc12b34a69eec437060235b35",
   *         "finish": false,
   *         "questionPoints": [
   *           [
   *             { "x": 66, "y": 740 },
   *             { "x": 465, "y": 741 },
   *             { "x": 465, "y": 870 },
   *             { "x": 65, "y": 870 }
   *           ]
   *         ]
   *       }
   *     ]
   *   }
   * }
   */
  data?: GetEduHomeworkCorrectionResultResponseBodyData;
  /**
   * @remarks
   * The error message. A value of success indicates a successful request. An error description indicates a failed request.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID, which can be used for troubleshooting.
   * 
   * @example
   * 3f1c9a52-1e2b-4c77-9a30-8f2e1d4b0a11
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetEduHomeworkCorrectionResultResponseBodyData,
      message: 'string',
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

