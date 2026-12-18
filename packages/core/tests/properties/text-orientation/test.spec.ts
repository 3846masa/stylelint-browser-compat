/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-orientation: mixed;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.text-orientation',
        '"text-orientation" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-orientation',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-orientation: mixed;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.text-orientation.mixed',
        '"mixed" value specified as text-orientation',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-orientation',
      ),
    },
  ],
});
