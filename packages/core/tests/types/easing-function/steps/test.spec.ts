/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.transition-timing-function'],
      },
      browserslist: 'ie 9',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          transition-timing-function: steps(2, start);
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 46,
      message: messages.rejected(
        'types.easing-function.steps',
        '"steps()" function',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function/steps',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-timing-function: step-start;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 41,
      message: messages.rejected(
        'types.easing-function.steps',
        '"step-start" value',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function/steps',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-timing-function: step-end;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 39,
      message: messages.rejected(
        'types.easing-function.steps',
        '"step-end" value',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function/steps',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-timing-function: step-start;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 41,
      message: messages.rejected(
        'properties.transition-timing-function.step-start',
        '"step-start" value specified as transition-timing-function',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-timing-function',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-timing-function: step-end;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 39,
      message: messages.rejected(
        'properties.transition-timing-function.step-end',
        '"step-end" value specified as transition-timing-function',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-timing-function',
      ),
    },
  ],
});
