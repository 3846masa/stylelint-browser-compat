/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties', 'properties.background-position'] }, browserslist: 'safari 6.1' }],
  reject: [
    {
      code: stripIndent`
        #id {
          background-position: left 10px;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.background-position.side-relative_values',
        'side-relative values',
        'Safari 6.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position',
      ),
    },
  ],
});

testRule({
  config: [true, { allow: { features: ['properties.background-position.left'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id { background-position: left 10px; }
      `,
      line: 1,
      column: 28,
      endLine: 1,
      endColumn: 37,
      message: messages.rejected(
        'properties.background-position.side-relative_values',
        'side-relative values',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position',
      ),
    },
  ],
});
