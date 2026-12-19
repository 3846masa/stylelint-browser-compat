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
        features: [
          'properties.background-clip',
          'properties.background-origin',
          'properties.background-clip.content-box',
          'properties.background.background-origin',
          'properties.background.background-clip',
        ],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-origin: content-box;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.background-origin.content-box',
        '"content-box" value specified as background-origin',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-origin',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: content-box;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.background.content-box',
        '"content-box" value specified as background',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: content-box;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.background-origin.content-box',
        '"content-box" value specified as background-origin',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-origin',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: content-box border-box;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.background.content-box',
        '"content-box" value specified as background',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: content-box border-box;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.background-origin.content-box',
        '"content-box" value specified as background-origin',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-origin',
      ),
    },
    {
      code: stripIndent`
        #id {
          background: content-box border-box;
        }
      `,
      line: 2,
      column: 27,
      endLine: 2,
      endColumn: 37,
      message: messages.rejected(
        'properties.background.border-box',
        '"border-box" value specified as background',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background',
      ),
    },
  ],
});
