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
          text-justify: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.text-justify',
        '"text-justify" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-justify',
      ),
    },
    {
      code: stripIndent`
        #id {
          text-justify: none;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.text-justify.none',
        '"none" value specified as text-justify',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-justify',
      ),
    },
  ],
});
