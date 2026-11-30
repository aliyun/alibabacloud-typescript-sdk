// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateEduHomeworkCorrectSubmitResponseBodyDataQuestionResultsAnswerResultsAnswerPoints extends $dara.Model {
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

export class CreateEduHomeworkCorrectSubmitResponseBodyDataQuestionResultsAnswerResultsCheckPoint extends $dara.Model {
  /**
   * @remarks
   * The X-axis coordinate.
   * 
   * @example
   * 120
   */
  x?: number;
  /**
   * @remarks
   * The Y-axis coordinate.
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

export class CreateEduHomeworkCorrectSubmitResponseBodyDataQuestionResultsAnswerResults extends $dara.Model {
  /**
   * @remarks
   * The coordinate group of the user\"s answer area. It generally contains four vertex coordinates, arranged in the following order: top-left, top-right, bottom-right, and bottom-left.
   * 
   * @example
   * [{"x":411,"y":257},{"x":572,"y":257},{"x":572,"y":293},{"x":411,"y":293}]
   */
  answerPoints?: CreateEduHomeworkCorrectSubmitResponseBodyDataQuestionResultsAnswerResultsAnswerPoints[];
  /**
   * @remarks
   * The coordinates of the grading mark point.
   * 
   * @example
   * { "x": 316, "y": 267 }
   */
  checkPoint?: CreateEduHomeworkCorrectSubmitResponseBodyDataQuestionResultsAnswerResultsCheckPoint;
  /**
   * @remarks
   * The grading result. Valid values:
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
   * 2
   */
  standardAnswer?: string;
  /**
   * @remarks
   * The student\"s answer.
   * 
   * @example
   * 2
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
      answerPoints: { 'type': 'array', 'itemType': CreateEduHomeworkCorrectSubmitResponseBodyDataQuestionResultsAnswerResultsAnswerPoints },
      checkPoint: CreateEduHomeworkCorrectSubmitResponseBodyDataQuestionResultsAnswerResultsCheckPoint,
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

export class CreateEduHomeworkCorrectSubmitResponseBodyDataQuestionResultsQuestionPoints extends $dara.Model {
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

export class CreateEduHomeworkCorrectSubmitResponseBodyDataQuestionResults extends $dara.Model {
  /**
   * @remarks
   * The answer points and grading results.
   */
  answerResults?: CreateEduHomeworkCorrectSubmitResponseBodyDataQuestionResultsAnswerResults[];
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
   * The text content of the question, which can include LaTeX, line breaks, and whitespace.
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
   * The coordinates of the question area, represented as a two-dimensional array. Each block contains four {x,y} points, arranged in the following order: top-left, top-right, bottom-right, and bottom-left.
   * 
   * @example
   * [[{"x":65,"y":303},{"x":464,"y":304},{"x":464,"y":440},{"x":64,"y":440}]]
   */
  questionPoints?: CreateEduHomeworkCorrectSubmitResponseBodyDataQuestionResultsQuestionPoints[][];
  /**
   * @remarks
   * The question type.
   * 
   * @example
   * Mental arithmetic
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
      answerResults: { 'type': 'array', 'itemType': CreateEduHomeworkCorrectSubmitResponseBodyDataQuestionResultsAnswerResults },
      finish: 'boolean',
      questionContent: 'string',
      questionId: 'string',
      questionPoints: { 'type': 'array', 'itemType': { 'type': 'array', 'itemType': CreateEduHomeworkCorrectSubmitResponseBodyDataQuestionResultsQuestionPoints } },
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

export class CreateEduHomeworkCorrectSubmitResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The clockwise rotation angle of the image, in degrees.
   * 
   * @example
   * 0
   */
  angle?: number;
  /**
   * @remarks
   * The URL of the corrected image, which serves as the baseline for all result coordinates. If dewarp is set to false, this may be the URL of the rotated original image.
   * 
   * @example
   * https://example.com/dewarp.jpg
   */
  dewarpUrl?: string;
  /**
   * @remarks
   * The question recognition and grading results.
   */
  questionResults?: CreateEduHomeworkCorrectSubmitResponseBodyDataQuestionResults[];
  /**
   * @remarks
   * The task status. The submission operation always returns running. Valid values:
   * - **running**: The task is running.
   * - **success**: The task is successful.
   * - **failed**: The task failed.
   * 
   * @example
   * running/ success / failed
   */
  status?: string;
  /**
   * @remarks
   * The unique identifier of the task, which must be included in subsequent queries.
   * 
   * @example
   * task-20261116-abc123
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      angle: 'angle',
      dewarpUrl: 'dewarpUrl',
      questionResults: 'questionResults',
      status: 'status',
      taskId: 'taskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      angle: 'number',
      dewarpUrl: 'string',
      questionResults: { 'type': 'array', 'itemType': CreateEduHomeworkCorrectSubmitResponseBodyDataQuestionResults },
      status: 'string',
      taskId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.questionResults)) {
      $dara.Model.validateArray(this.questionResults);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateEduHomeworkCorrectSubmitResponseBody extends $dara.Model {
  /**
   * @remarks
   * The result code. If the request is processed normally, the value is SUCCESS. If the request fails, the value is a specific error code.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The result data.
   */
  data?: CreateEduHomeworkCorrectSubmitResponseBodyData;
  /**
   * @remarks
   * The error message. If the request is successful, the value is success. If the request fails, the value is the error description.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID provided by the caller.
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
      data: CreateEduHomeworkCorrectSubmitResponseBodyData,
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

