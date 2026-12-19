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
          transition-timing-function: linear;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 37,
      message: messages.rejected(
        'types.easing-function',
        '"linear" value',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-timing-function: ease;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'types.easing-function',
        '"ease" value',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-timing-function: ease-in;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 38,
      message: messages.rejected(
        'types.easing-function',
        '"ease-in" value',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-timing-function: ease-out;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 39,
      message: messages.rejected(
        'types.easing-function',
        '"ease-out" value',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-timing-function: ease-in-out;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 42,
      message: messages.rejected(
        'types.easing-function',
        '"ease-in-out" value',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/easing-function',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-timing-function: linear;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 37,
      message: messages.rejected(
        'properties.transition-timing-function.linear',
        '"linear" value specified as transition-timing-function',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-timing-function',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-timing-function: ease;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 35,
      message: messages.rejected(
        'properties.transition-timing-function.ease',
        '"ease" value specified as transition-timing-function',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-timing-function',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-timing-function: ease-in;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 38,
      message: messages.rejected(
        'properties.transition-timing-function.ease-in',
        '"ease-in" value specified as transition-timing-function',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-timing-function',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-timing-function: ease-out;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 39,
      message: messages.rejected(
        'properties.transition-timing-function.ease-out',
        '"ease-out" value specified as transition-timing-function',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-timing-function',
      ),
    },
    {
      code: stripIndent`
        #id {
          transition-timing-function: ease-in-out;
        }
      `,
      line: 2,
      column: 31,
      endLine: 2,
      endColumn: 42,
      message: messages.rejected(
        'properties.transition-timing-function.ease-in-out',
        '"ease-in-out" value specified as transition-timing-function',
        'IE 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-timing-function',
      ),
    },
  ],
});
