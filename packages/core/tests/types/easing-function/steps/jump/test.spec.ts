/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: { features: ['properties.transition-timing-function', 'properties.transition-timing-function.jump'] },
      browserslist: 'chrome 76',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          transition-timing-function: steps(3, jump-none);
        }
      `,
      line: 2,
      column: 40,
      endLine: 2,
      endColumn: 49,
      message: messages.rejected(
        'types.easing-function.steps.jump',
        '"jump-none" keyword for steps()',
        'Chrome 76',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function/steps',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-timing-function: steps(3, jump-start);
        }
      `,
      line: 2,
      column: 40,
      endLine: 2,
      endColumn: 50,
      message: messages.rejected(
        'types.easing-function.steps.jump',
        '"jump-start" keyword for steps()',
        'Chrome 76',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function/steps',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-timing-function: steps(3, jump-end);
        }
      `,
      line: 2,
      column: 40,
      endLine: 2,
      endColumn: 48,
      message: messages.rejected(
        'types.easing-function.steps.jump',
        '"jump-end" keyword for steps()',
        'Chrome 76',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function/steps',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-timing-function: steps(3, jump-both);
        }
      `,
      line: 2,
      column: 40,
      endLine: 2,
      endColumn: 49,
      message: messages.rejected(
        'types.easing-function.steps.jump',
        '"jump-both" keyword for steps()',
        'Chrome 76',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function/steps',
      ),
    },
  ],
});
